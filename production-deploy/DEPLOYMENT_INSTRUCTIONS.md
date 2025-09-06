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
