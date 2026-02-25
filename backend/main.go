package main

import (
	"bharosa-backend/internal/config"
	"bharosa-backend/internal/handlers"
	"bharosa-backend/internal/initialization"
	"bharosa-backend/internal/middleware"
	"log"
	"net/http"
)

func main() {
	// Initialize data files
	initialization.InitData()

	// API routes with middleware
	http.Handle("/api/login", middleware.CORS(http.HandlerFunc(handlers.HandleLogin)))
	http.Handle("/api/data/health", middleware.CORS(http.HandlerFunc(handlers.HandleHealth)))
	http.Handle("/api/data/", middleware.CORS(http.HandlerFunc(handlers.HandleData)))
	http.Handle("/api/upload", middleware.CORS(middleware.Auth(http.HandlerFunc(handlers.HandleUpload))))
	http.Handle("/api/messages", middleware.CORS(middleware.Auth(http.HandlerFunc(handlers.HandleMessages))))
	http.Handle("/uploads/", middleware.CORS(http.StripPrefix("/uploads/", http.FileServer(http.Dir(config.UploadDir)))))

	port := "0.0.0.0:8080"
	log.Printf("Go backend starting on %s...", port)
	if err := http.ListenAndServe(port, nil); err != nil {
		log.Fatal(err)
	}
}
