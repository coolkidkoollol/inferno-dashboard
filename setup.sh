#!/bin/bash

# INFERNO Dashboard Setup Script for Railway.com

echo "🔥 INFERNO Dashboard - Setting up..."

# Install backend dependencies
cd backend
npm install --production
cd ..

echo "✅ Setup complete!"
echo "🚀 Starting INFERNO Dashboard..."

npm start
