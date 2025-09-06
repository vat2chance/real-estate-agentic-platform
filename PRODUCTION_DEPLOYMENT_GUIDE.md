# 🚀 Production Deployment Guide

## Overview

This guide provides complete instructions for deploying the Reel Estate platform to production with zero-downtime deployment, comprehensive monitoring, and enterprise-grade security.

## 🎯 Deployment Targets

**Which deployment target would you like me to configure?**

1. **Vercel** - Serverless deployment with edge functions
2. **Render** - Full-stack platform with managed databases
3. **Fly.io** - Global deployment with edge computing
4. **Netlify** - JAMstack deployment with serverless functions
5. **AWS/GCP/Azure** - Cloud provider with Kubernetes
6. **DigitalOcean** - Droplet-based deployment
7. **Railway** - Modern deployment platform
8. **Custom** - Your own infrastructure

## 📋 Pre-Deployment Checklist

### ✅ Environment Configuration
- [ ] Copy `env.production.example` to `.env`
- [ ] Configure all required environment variables
- [ ] Set up production database (PostgreSQL)
- [ ] Set up production Redis instance
- [ ] Configure Stripe live mode keys
- [ ] Set up Supabase production project
- [ ] Configure email service (SMTP)
- [ ] Set up CDN for static assets

### ✅ Security Setup
- [ ] Generate strong JWT secrets (32+ characters)
- [ ] Configure CORS for production domain
- [ ] Set up rate limiting
- [ ] Configure SSL/TLS certificates
- [ ] Set up firewall rules
- [ ] Configure security headers

### ✅ Database Preparation
- [ ] Run production migrations: `npm run db:migrate:prod`
- [ ] Seed initial data: `npm run db:seed:prod`
- [ ] Create database backups
- [ ] Verify all indexes and constraints

### ✅ Stripe Configuration
- [ ] Set up Stripe live mode
- [ ] Configure webhook endpoint
- [ ] Test payment processing
- [ ] Verify webhook signature validation

## 🔧 Production Build Process

### 1. Environment Validation
```bash
# Validate all environment variables
npm run typecheck
npm run lint:check
```

### 2. Database Migration
```bash
# Apply production migrations
npm run db:migrate:prod

# Verify migration status
npm run db:migrate:status
```

### 3. Production Build
```bash
# Build for production
npm run build:prod

# Verify build
ls -la dist/
```

### 4. Health Checks
```bash
# Start application
npm run start:prod

# Check health endpoints
curl -f http://localhost:3001/healthz
curl -f http://localhost:3001/ready
curl -f http://localhost:3001/live
```

## 🚀 Deployment Commands

### Quick Deploy
```bash
# Full deployment sequence
npm run deploy:check
npm run db:migrate:prod
npm run build:prod
npm run start:prod
npm run health:check
```

### Docker Deployment
```bash
# Build production image
docker build -f Dockerfile.prod -t real-estate-backend:prod .

# Run container
docker run -d \
  --name real-estate-backend \
  -p 3001:3001 \
  --env-file .env \
  real-estate-backend:prod
```

### PM2 Deployment
```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start dist/main.js --name real-estate-backend

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🔍 Monitoring & Observability

### Health Endpoints
- **Health Check**: `GET /healthz`
- **Readiness**: `GET /ready`
- **Liveness**: `GET /live`
- **Detailed Health**: `GET /health/detailed`

### Monitoring Setup
- **Sentry**: Error tracking and performance monitoring
- **OpenTelemetry**: Distributed tracing
- **Prometheus**: Metrics collection
- **Grafana**: Metrics visualization

### Logging
- **Structured Logs**: JSON format for production
- **Log Levels**: Error, Warn, Info, Debug
- **Log Rotation**: Automatic log file rotation
- **Centralized Logging**: Send logs to external service

## 🔒 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Session management

### API Security
- Rate limiting per endpoint
- CORS configuration
- Input validation and sanitization
- SQL injection prevention
- XSS protection

### Infrastructure Security
- HTTPS/TLS encryption
- Security headers (Helmet.js)
- Content Security Policy
- CSRF protection
- IP whitelisting for admin endpoints

## 💳 Payment Processing

### Stripe Integration
- Live mode configuration
- Webhook signature verification
- Idempotent webhook processing
- Payment retry logic
- Refund management
- Invoice generation

### Webhook Endpoints
- **Stripe Webhooks**: `/api/v1/webhooks/stripe`
- **Test Webhooks**: `/api/v1/webhooks/stripe/test`
- **Webhook Receipts**: Database tracking of all webhook events

## 📊 Analytics & Tracking

### Advertising Analytics
- Real-time performance metrics
- Campaign analytics
- Advertiser insights
- Platform-wide analytics
- Export capabilities (CSV/JSON)

### Dynamic Pricing
- Demand-based pricing
- Seasonal multipliers
- Competition analysis
- Quality scoring
- Pricing forecasts

## 🛠️ Maintenance & Operations

### Database Maintenance
```bash
# Backup database
npm run db:backup

# Restore database
npm run db:restore <backup-file>

# Check migration status
npm run db:migrate:status
```

### Application Maintenance
```bash
# View logs
pm2 logs real-estate-backend

# Monitor performance
pm2 monit

# Restart application
pm2 restart real-estate-backend

# Update application
git pull
npm run build:prod
pm2 restart real-estate-backend
```

### Monitoring Commands
```bash
# Check health
curl -f http://localhost:3001/healthz

# View detailed health
curl http://localhost:3001/health/detailed

# Check metrics
curl http://localhost:3001/metrics
```

## 🚨 Emergency Procedures

### Application Down
1. Check PM2 status: `pm2 status`
2. Restart application: `pm2 restart real-estate-backend`
3. Check logs: `pm2 logs real-estate-backend`
4. Verify health: `curl -f http://localhost:3001/healthz`

### Database Issues
1. Check connection: `npm run db:migrate:status`
2. Restore from backup: `npm run db:restore <backup>`
3. Check database logs
4. Contact database administrator

### High Resource Usage
1. Monitor resources: `pm2 monit`
2. Check for memory leaks in logs
3. Restart application if needed
4. Scale horizontally if necessary

## 📞 Support & Contacts

### Development Team
- **Lead Developer**: [Your Name] - [email]
- **DevOps Engineer**: [Name] - [email]
- **Database Admin**: [Name] - [email]

### External Services
- **Stripe Support**: https://support.stripe.com
- **Supabase Support**: https://supabase.com/support
- **Hosting Provider**: [Your hosting provider support]

### Emergency Contacts
- **On-Call Engineer**: [Phone Number]
- **Manager**: [Phone Number]
- **Escalation**: [Phone Number]

## 🎯 Next Steps

1. **Choose Deployment Target**: Let me know which platform you'd like to deploy to
2. **Configure Environment**: Set up all required environment variables
3. **Run Deployment**: Execute the deployment commands
4. **Verify Deployment**: Run post-deployment tests
5. **Monitor**: Set up monitoring and alerts
6. **Go Live**: Announce the production launch

## 📚 Additional Resources

- [Release Checklist](./RELEASE_CHECKLIST.md)
- [Advertising System Guide](./ADVERTISING_SYSTEM_GUIDE.md)
- [Admin System Guide](./ADMIN_SYSTEM_GUIDE.md)
- [API Documentation](./docs/api.md)
- [Database Schema](./prisma/schema.prisma)

---

**Ready to deploy?** Let me know your deployment target and I'll provide specific configuration instructions for your chosen platform!
