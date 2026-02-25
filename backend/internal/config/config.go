package config

import (
	"os"
)

var (
	DataDir          = "/app/data"
	UploadDir        = "/app/uploads"
	SessionSecret    = ""
	AdminEmail       = ""
	AdminPassword    = ""
	AuthorizedOrigin = "*" // Default to allow all in dev, but overridden by env
)

func init() {
	// ... (previous logic for DataDir and UploadDir)
	if d := os.Getenv("DATA_DIR"); d != "" {
		DataDir = d
	}
	if u := os.Getenv("UPLOAD_DIR"); u != "" {
		UploadDir = u
	}

	SessionSecret = os.Getenv("SESSION_SECRET")
	if SessionSecret == "" {
		SessionSecret = "dev-session-secret-change-me"
	}

	AdminEmail = os.Getenv("ADMIN_EMAIL")
	AdminPassword = os.Getenv("ADMIN_PASSWORD")

	if origin := os.Getenv("FRONTEND_URL"); origin != "" {
		AuthorizedOrigin = origin
	}
}
