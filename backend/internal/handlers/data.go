package handlers

import (
	"bharosa-backend/internal/auth"
	"bharosa-backend/internal/config"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
)

var Mu sync.Mutex

func isAuthorized(r *http.Request) bool {
	// 2. Check for Bearer Token or Cookie
	authHeader := r.Header.Get("Authorization")
	token := ""
	if strings.HasPrefix(authHeader, "Bearer ") {
		token = strings.TrimPrefix(authHeader, "Bearer ")
	} else {
		if cookie, err := r.Cookie("bharosa_session"); err == nil {
			token = cookie.Value
		}
	}

	if token != "" {
		if _, err := auth.VerifyToken(token); err == nil {
			return true
		}
	}
	return false
}

func HandleData(w http.ResponseWriter, r *http.Request) {
	filename := strings.TrimPrefix(r.URL.Path, "/api/data/")
	if filename == "" {
		http.Error(w, "Filename required", http.StatusBadRequest)
		return
	}

	// Security: prevent path traversal
	filename = filepath.Base(filename)
	if !strings.HasSuffix(filename, ".json") {
		filename += ".json"
	}

	// Determine if this is a public file for GET requests
	publicFiles := map[string]bool{
		"intents.json":       true,
		"company.json":       true,
		"team_data.json":     true,
		"products_data.json": true,
		"expertise.json":     true,
		"hero.json":          true,
	}

	isPublicRead := r.Method == "GET" && publicFiles[filename]

	// Require Auth if not public read
	if !isPublicRead && !isAuthorized(r) {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	filePath := filepath.Join(config.DataDir, filename)
	log.Printf("Backend Processing: %s %s (Public: %v)", r.Method, filename, isPublicRead)

	switch r.Method {
	case "GET":
		data, err := os.ReadFile(filePath)
		if err != nil {
			if os.IsNotExist(err) {
				w.Header().Set("Content-Type", "application/json")
				w.Write([]byte("{}"))
				return
			}
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(data)

	case "POST":
		Mu.Lock()
		defer Mu.Unlock()

		body, err := io.ReadAll(r.Body)
		if err != nil {
			http.Error(w, "Failed to read request body", http.StatusBadRequest)
			return
		}

		// Validate it's proper JSON
		var js json.RawMessage
		if err := json.Unmarshal(body, &js); err != nil {
			http.Error(w, "Invalid JSON", http.StatusBadRequest)
			return
		}

		// Logic to delete prefilled/placeholder data
		// If the file is being updated by the admin, we ensure it's "clean"
		// (The simple way is to just write the new data as requested)
		// But to explicitly follow "deleted once the admin enters the data himself",
		// we can ensure we aren't appending or merging if we are in "setup" mode.

		// For Bharosa, 'prefilled data' often resides in JSON files.
		// Writing the new JSON body naturally replaces the old data.

		// Atomic write
		tempPath := filePath + ".tmp"
		if err := os.WriteFile(tempPath, body, 0644); err != nil {
			http.Error(w, "Failed to write temp file", http.StatusInternalServerError)
			return
		}

		if err := os.Rename(tempPath, filePath); err != nil {
			http.Error(w, "Failed to save file", http.StatusInternalServerError)
			return
		}

		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"success"}`))

	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}
