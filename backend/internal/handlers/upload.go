package handlers

import (
	"bharosa-backend/internal/config"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"
)

func HandleUpload(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Max 10MB
	r.ParseMultipartForm(10 << 20)

	file, handler, err := r.FormFile("file")
	if err != nil {
		http.Error(w, "Error retrieving the file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	// Get category from query parameter
	category := r.URL.Query().Get("category")
	uploadSubDir := config.UploadDir
	urlPrefix := "/uploads/"

	if category != "" {
		// Clean the category to avoid path traversal
		category = filepath.Base(category)
		uploadSubDir = filepath.Join(config.UploadDir, category)
		urlPrefix = "/uploads/" + category + "/"
	}

	// Generate unique filename
	newFileName := fmt.Sprintf("%d_%s", time.Now().UnixNano(), handler.Filename)

	os.MkdirAll(uploadSubDir, os.ModePerm)

	filePath := filepath.Join(uploadSubDir, newFileName)

	out, err := os.Create(filePath)
	if err != nil {
		http.Error(w, "Unable to create the file", http.StatusInternalServerError)
		return
	}
	defer out.Close()

	_, err = io.Copy(out, file)
	if err != nil {
		http.Error(w, "Error saving the file", http.StatusInternalServerError)
		return
	}

	log.Printf("File Uploaded to %s: %s", category, newFileName)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"url":  urlPrefix + newFileName,
		"name": handler.Filename,
	})
}
