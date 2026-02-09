#!/usr/bin/env bash
set -e

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Copy built files to backend/static
rm -rf backend/static
cp -r frontend/dist backend/static

# Install backend deps
cd backend
pip install -r requirements.txt
