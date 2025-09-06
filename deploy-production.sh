#!/bin/bash

echo "🚀 Deploying NestLink to Production HTTPS Hosting..."

# Set environment variables for production
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "ops/docker-compose.yml" ]; then
    print_error "Please run this script from the real-estate-agentic-saas directory"
    exit 1
fi

print_status "Starting production deployment..."

# Create production deployment directory
PROD_DIR="production-deploy"
rm -rf "$PROD_DIR"
mkdir -p "$PROD_DIR"

print_status "Building production Docker images..."

# Build production images
docker compose -f ops/docker-compose.yml build --no-cache

if [ $? -ne 0 ]; then
    print_error "Failed to build Docker images"
    exit 1
fi

print_success "Docker images built successfully"

# Create production docker-compose file
print_status "Creating production docker-compose configuration..."

cat > "$PROD_DIR/docker-compose.prod.yml" << 'EOF'
version: '3.8'

services:
  web:
    image: ops-web:latest
    ports:
      - "80:3000"
      - "443:3000"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3

  app-server:
    image: ops-app-server:latest
    ports:
      - "8000:8000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/nestlink
      - MONGODB_AVAILABLE=true
    depends_on:
      - mongo
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_DATABASE=nestlink
    volumes:
      - mongo_data:/data/db
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - web
      - app-server
    restart: unless-stopped

volumes:
  mongo_data:
EOF

# Create Nginx configuration for HTTPS
print_status "Creating Nginx HTTPS configuration..."

cat > "$PROD_DIR/nginx.conf" << 'EOF'
events {
    worker_connections 1024;
}

http {
    upstream web_app {
        server web:3000;
    }

    upstream api_server {
        server app-server:8000;
    }

    # HTTP to HTTPS redirect
    server {
        listen 80;
        server_name _;
        return 301 https://$host$request_uri;
    }

    # HTTPS server
    server {
        listen 443 ssl http2;
        server_name _;

        # SSL configuration (you'll need to add your certificates)
        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384;
        ssl_prefer_server_ciphers off;

        # Security headers
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
        add_header X-Frame-Options DENY always;
        add_header X-Content-Type-Options nosniff always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;

        # Web application
        location / {
            proxy_pass http://web_app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # PWA headers
            add_header Service-Worker-Allowed "/";
            add_header Cache-Control "public, max-age=0, must-revalidate";
        }

        # API endpoints
        location /api/ {
            proxy_pass http://api_server/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Health check
        location /health {
            proxy_pass http://api_server/health;
            access_log off;
        }

        # Static files with caching
        location /_next/static/ {
            proxy_pass http://web_app;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }

        # PWA files
        location = /manifest.json {
            proxy_pass http://web_app;
            add_header Cache-Control "public, max-age=0, must-revalidate";
        }

        location = /sw.js {
            proxy_pass http://web_app;
            add_header Cache-Control "public, max-age=0, must-revalidate";
        }
    }
}
EOF

# Create SSL directory structure
mkdir -p "$PROD_DIR/ssl"

# Create deployment instructions
print_status "Creating deployment instructions..."

cat > "$PROD_DIR/DEPLOYMENT_INSTRUCTIONS.md" << 'EOF'
# 🚀 NestLink Production Deployment Guide

## 📋 Prerequisites

1. **Domain Name**: You need a domain name for your app
2. **SSL Certificates**: HTTPS is required for PWA features
3. **Server**: VPS or cloud server with Docker support
4. **DNS**: Configure your domain to point to your server

## 🔐 SSL Certificate Setup

### Option 1: Let's Encrypt (Free)
```bash
# Install certbot
sudo apt update
sudo apt install certbot

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Copy certificates to ssl directory
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem ssl/cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem ssl/key.pem
```

### Option 2: Self-Signed (Development Only)
```bash
# Generate self-signed certificate
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout ssl/key.pem -out ssl/cert.pem
```

## 🚀 Deployment Steps

1. **Upload files to your server**
   ```bash
   scp -r production-deploy/* user@your-server:/path/to/app/
   ```

2. **SSH into your server**
   ```bash
   ssh user@your-server
   ```

3. **Navigate to app directory**
   ```bash
   cd /path/to/app
   ```

4. **Start the application**
   ```bash
   docker compose -f docker-compose.prod.yml up -d
   ```

5. **Check status**
   ```bash
   docker compose -f docker-compose.prod.yml ps
   ```

## 🌐 Domain Configuration

1. **Point your domain to your server IP**
2. **Wait for DNS propagation** (can take up to 48 hours)
3. **Access your app**: https://yourdomain.com

## 📱 PWA Testing

1. **Open https://yourdomain.com on mobile**
2. **Look for "Add to Home Screen" prompt**
3. **Install the app**
4. **Test offline functionality**

## 📊 Monitoring

- **Health Check**: https://yourdomain.com/health
- **Container Logs**: `docker compose -f docker-compose.prod.yml logs`
- **Performance**: Use Chrome DevTools Lighthouse

## 🔧 Troubleshooting

### Common Issues:
1. **SSL Errors**: Check certificate paths and permissions
2. **Port Conflicts**: Ensure ports 80, 443, 3000, 8000 are free
3. **DNS Issues**: Verify domain points to correct IP
4. **Container Issues**: Check logs with `docker logs <container_name>`

### Debug Commands:
```bash
# Check container status
docker compose -f docker-compose.prod.yml ps

# View logs
docker compose -f docker-compose.prod.yml logs -f

# Restart services
docker compose -f docker-compose.prod.yml restart

# Check SSL certificate
openssl x509 -in ssl/cert.pem -text -noout
```

## 🔄 Updates

To update your deployment:
1. Pull latest code
2. Rebuild images: `docker compose -f docker-compose.prod.yml build --no-cache`
3. Restart services: `docker compose -f docker-compose.prod.yml up -d`

## 📞 Support

- Check container logs for errors
- Verify SSL certificate validity
- Test PWA installation on mobile devices
- Monitor performance metrics
EOF

# Create environment file template
print_status "Creating environment configuration..."

cat > "$PROD_DIR/.env.production" << 'EOF'
# Production Environment Variables
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# Database Configuration
MONGODB_URI=mongodb://mongo:27017/nestlink
MONGODB_AVAILABLE=true

# Security
JWT_SECRET=your-super-secret-jwt-key-here
SESSION_SECRET=your-super-secret-session-key-here

# PWA Configuration
PWA_NAME=NestLink
PWA_SHORT_NAME=NestLink
PWA_DESCRIPTION=AI-powered real estate platform
PWA_THEME_COLOR=#2563eb
PWA_BACKGROUND_COLOR=#ffffff

# Optional: Analytics
# GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
# SENTRY_DSN=your-sentry-dsn
EOF

# Create startup script
print_status "Creating startup script..."

cat > "$PROD_DIR/start.sh" << 'EOF'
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
EOF

chmod +x "$PROD_DIR/start.sh"

# Create stop script
print_status "Creating stop script..."

cat > "$PROD_DIR/stop.sh" << 'EOF'
#!/bin/bash

echo "🛑 Stopping NestLink Production Server..."

docker compose -f docker-compose.prod.yml down

echo "✅ NestLink production server stopped!"
EOF

chmod +x "$PROD_DIR/stop.sh"

# Create backup script
print_status "Creating backup script..."

cat > "$PROD_DIR/backup.sh" << 'EOF'
#!/bin/bash

echo "💾 Creating NestLink backup..."

BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

# Backup MongoDB data
echo "Backing up MongoDB data..."
docker compose -f docker-compose.prod.yml exec mongo mongodump --out /tmp/backup
docker compose -f docker-compose.prod.yml cp mongo:/tmp/backup "$BACKUP_DIR/mongodb"

# Backup configuration files
echo "Backing up configuration files..."
cp docker-compose.prod.yml "$BACKUP_DIR/"
cp nginx.conf "$BACKUP_DIR/"
cp .env.production "$BACKUP_DIR/"

echo "✅ Backup created in: $BACKUP_DIR"
EOF

chmod +x "$PROD_DIR/backup.sh"

print_success "Production deployment package created successfully!"
echo ""
echo "📁 Production files created in: $PROD_DIR/"
echo ""
echo "🚀 Next steps:"
echo "1. Upload $PROD_DIR/ to your production server"
echo "2. Set up SSL certificates in the ssl/ directory"
echo "3. Configure your domain DNS"
echo "4. Run ./start.sh to start production server"
echo ""
echo "📚 See $PROD_DIR/DEPLOYMENT_INSTRUCTIONS.md for detailed instructions"
echo ""
echo "🌐 Your NestLink PWA will be available at: https://yourdomain.com"
