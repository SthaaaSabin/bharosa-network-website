#!/bin/bash
set -e

# Always operate from script directory
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# Service names from docker-compose.yml
FRONTEND_SERVICE="web"
BACKEND_SERVICE="backend"

# Images (matching transfer.sh)
FRONTEND_IMAGE="bharosa-frontend:latest"
BACKEND_IMAGE="bharosa-backend:latest"

HOME_DIR="$HOME"

echo "▶ Stopping old containers..."
# Using docker compose to stop services is cleaner if compose is available
docker compose stop $FRONTEND_SERVICE $BACKEND_SERVICE 2>/dev/null || true

echo "▶ Removing old images..."
docker rmi $FRONTEND_IMAGE $BACKEND_IMAGE 2>/dev/null || true

echo "▶ Moving image tarballs from home to project..."
mv "$HOME_DIR/bharosa-frontend.tar.gz" . 2>/dev/null || true
mv "$HOME_DIR/bharosa-backend.tar.gz" . 2>/dev/null || true

echo "▶ Loading Docker images..."
if [ -f "bharosa-frontend.tar.gz" ]; then
    docker load < bharosa-frontend.tar.gz
fi
if [ -f "bharosa-backend.tar.gz" ]; then
    docker load < bharosa-backend.tar.gz
fi

echo "▶ Starting docker compose..."
docker compose up -d

echo "▶ Cleaning up tarballs..."
rm -f bharosa-frontend.tar.gz bharosa-backend.tar.gz

echo "✅ Bharosa deployment completed successfully."
