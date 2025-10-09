#!/bin/bash

# Build script for Vercel deployment
echo "Starting build process..."

# Set executable permissions for react-scripts
chmod +x node_modules/.bin/react-scripts

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm ci
fi

# Run the build
echo "Building application..."
npm run build

echo "Build completed successfully!"
