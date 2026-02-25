package initialization

import (
	"bharosa-backend/internal/config"
	"encoding/json"
	"log"
	"os"
	"path/filepath"
)

func InitData() {
	log.Println("Initializing backend data...")

	// 1. Ensure Directories Exist
	dirs := []string{config.DataDir, config.UploadDir}
	for _, dir := range dirs {
		if err := os.MkdirAll(dir, os.ModePerm); err != nil {
			log.Fatalf("Critical: Could not create directory %s: %v", dir, err)
		}
	}

	// 2. Define Required Files and their Default Content
	files := map[string]interface{}{
		"hero.json":          map[string]interface{}{},
		"expertise.json":     []interface{}{},
		"team_data.json":     []interface{}{},
		"products_data.json": []interface{}{},
		"company.json":       map[string]interface{}{},
		"intents.json":       map[string]interface{}{"intents": []interface{}{}},
		"messages.json":      []interface{}{},
	}

	for filename, defaultContent := range files {
		filePath := filepath.Join(config.DataDir, filename)
		if _, err := os.Stat(filePath); os.IsNotExist(err) {
			log.Printf("Initializing missing file: %s", filename)

			data, err := json.MarshalIndent(defaultContent, "", "  ")
			if err != nil {
				log.Printf("Error encoding default for %s: %v", filename, err)
				continue
			}

			if err := os.WriteFile(filePath, data, 0644); err != nil {
				log.Printf("Error writing file %s: %v", filePath, err)
			}
		}
	}

	log.Println("Data initialization complete.")
}
