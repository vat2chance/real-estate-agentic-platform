#!/bin/bash

echo "🚀 Deploying NestLink to Netlify..."

# Build the app
echo "🔨 Building NestLink..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📁 Static files ready in 'out/' directory"
    echo ""
    echo "🌐 Deploy to Netlify:"
    echo "1. Visit: https://netlify.com"
    echo "2. Drag & drop the 'out/' folder"
    echo "3. Get your HTTPS URL instantly!"
    echo ""
    echo "🎯 Alternative: Git Integration"
    echo "1. Connect your GitHub repo"
    echo "2. Build command: npm run build"
    echo "3. Publish directory: out"
    echo ""
    echo "📱 Your PWA-ready NestLink app is ready for deployment!"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
