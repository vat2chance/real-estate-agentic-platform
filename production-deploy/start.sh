#!/bin/bash

echo "🚀 Starting NestLink Production Server..."

# Check if SSL certificates exist
if [ ! -f "ssl/cert.pem" ] || [ ! -f "ssl/key.pem" ]; then
    echo "⚠️  SSL certificates not found!"
    echo "Please set up SSL certificates before starting production server."
    echo "See DEPLOYMENT_INSTRUCTIONS.md for details."
    exit 1
fi

# Set proper permissions for SSL files
chmod 600 ssl/key.pem
chmod 644 ssl/cert.pem

# Start services
echo "Starting Docker services..."
docker compose -f docker-compose.prod.yml up -d

# Wait for services to be ready
echo "Waiting for services to be ready..."
sleep 30

# Check service status
echo "Checking service status..."
docker compose -f docker-compose.prod.yml ps

echo "✅ NestLink production server started!"
echo "🌐 Access your app at: https://yourdomain.com"
echo "📱 PWA features are now enabled!"
