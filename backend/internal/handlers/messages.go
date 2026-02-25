package handlers

import (
	"bharosa-backend/internal/config"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"time"
)

func HandleMessages(w http.ResponseWriter, r *http.Request) {
	messagesFile := filepath.Join(config.DataDir, "messages.json")

	switch r.Method {
	case "GET":
		data, err := os.ReadFile(messagesFile)
		if err != nil {
			if os.IsNotExist(err) {
				w.Header().Set("Content-Type", "application/json")
				w.Write([]byte("[]"))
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

		var newMessage map[string]interface{}
		if err := json.NewDecoder(r.Body).Decode(&newMessage); err != nil {
			http.Error(w, "Invalid JSON", http.StatusBadRequest)
			return
		}

		// Add ID if not present
		if _, ok := newMessage["id"]; !ok {
			newMessage["id"] = fmt.Sprintf("%d", time.Now().UnixNano())
		}

		// Read existing
		data, err := os.ReadFile(messagesFile)
		var messages []map[string]interface{}
		if err == nil {
			json.Unmarshal(data, &messages)
		}

		// Append
		messages = append(messages, newMessage)

		// Save
		updatedData, err := json.MarshalIndent(messages, "", "  ")
		if err != nil {
			http.Error(w, "Failed to encode messages", http.StatusInternalServerError)
			return
		}

		if err := os.WriteFile(messagesFile, updatedData, 0644); err != nil {
			http.Error(w, "Failed to save messages", http.StatusInternalServerError)
			return
		}

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]string{"status": "success"})

	case "DELETE":
		id := r.URL.Query().Get("id")
		if id == "" {
			http.Error(w, "ID required for deletion", http.StatusBadRequest)
			return
		}

		Mu.Lock()
		defer Mu.Unlock()

		data, err := os.ReadFile(messagesFile)
		if err != nil {
			http.Error(w, "Failed to read messages", http.StatusInternalServerError)
			return
		}

		var messages []map[string]interface{}
		json.Unmarshal(data, &messages)

		newMessages := []map[string]interface{}{}
		for _, m := range messages {
			if fmt.Sprintf("%v", m["id"]) != id {
				newMessages = append(newMessages, m)
			}
		}

		updatedData, _ := json.MarshalIndent(newMessages, "", "  ")
		os.WriteFile(messagesFile, updatedData, 0644)
		w.WriteHeader(http.StatusOK)

	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}
