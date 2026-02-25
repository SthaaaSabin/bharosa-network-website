#!/bin/bash
set -e

FRONTEND_IMAGE="bharosa-frontend:latest"
BACKEND_IMAGE="bharosa-backend:latest"

FRONTEND_TAR="bharosa-frontend.tar.gz"
BACKEND_TAR="bharosa-backend.tar.gz"

echo "▶ Deleting old local tar files (if any)..."
rm -f $FRONTEND_TAR $BACKEND_TAR

echo "▶ Removing old Docker images..."
docker rmi $FRONTEND_IMAGE $BACKEND_IMAGE 2>/dev/null || true

echo "▶ Building backend..."
docker build -t $BACKEND_IMAGE ./backend

echo "▶ Building frontend..."
docker build -t $FRONTEND_IMAGE --build-arg NEXT_PUBLIC_API_URL=/api ./frontend

echo "▶ Saving Docker images to tar.gz..."
docker save bharosa-frontend | gzip > $FRONTEND_TAR
docker save bharosa-backend  | gzip > $BACKEND_TAR

echo "▶ Transferring tar files to VM..."
scp $FRONTEND_TAR $BACKEND_TAR vm:~/

echo "▶ Cleaning up local tar files..."
rm -f $FRONTEND_TAR $BACKEND_TAR

echo "✅ Build, transfer, and cleanup completed"
