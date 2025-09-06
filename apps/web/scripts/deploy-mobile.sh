#!/bin/bash

echo "🚀 Deploying NestLink Mobile App..."

# Set environment variables for mobile build
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out public/sw.js public/manifest.json

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the mobile-optimized app
echo "🔨 Building mobile-optimized app..."
npm run build

# Copy service worker and manifest
echo "📱 Setting up PWA files..."
cp public/sw.js .next/static/
cp public/manifest.json .next/static/

# Create mobile build
echo "📱 Creating mobile build..."
npm run build:mobile

# Optimize for mobile
echo "⚡ Optimizing for mobile..."
# Add mobile-specific optimizations here

# Create deployment package
echo "📦 Creating deployment package..."
mkdir -p mobile-deploy
cp -r out/* mobile-deploy/
cp -r public/* mobile-deploy/

# Create mobile deployment info
cat > mobile-deploy/DEPLOYMENT.md << EOF
# NestLink Mobile App Deployment

## Build Information
- Build Date: $(date)
- Version: 1.0.0
- Environment: Production
- Mobile Optimized: Yes
- PWA Enabled: Yes

## Features
- ✅ Mobile-first responsive design
- ✅ Touch-optimized interface
- ✅ PWA capabilities
- ✅ Offline support
- ✅ Service worker caching
- ✅ Mobile app installation

## Deployment Instructions
1. Upload contents to your web server
2. Ensure HTTPS is enabled (required for PWA)
3. Verify service worker registration
4. Test mobile installation prompt

## Mobile Testing
- Test on various screen sizes
- Verify touch interactions
- Check PWA installation
- Test offline functionality
EOF

echo "✅ Mobile deployment package created in 'mobile-deploy/' directory"
echo "🚀 Ready for deployment to mobile-optimized hosting!"

# Optional: Start local server for testing
if [ "$1" = "--test" ]; then
    echo "🧪 Starting local test server..."
    cd mobile-deploy
    python3 -m http.server 8000
    echo "📱 Test your mobile app at: http://localhost:8000"
fi
