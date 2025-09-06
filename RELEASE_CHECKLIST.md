# 🚀 Production Release Checklist

## Pre-Release Preparation

### 1. Environment Setup
- [ ] **Environment Variables**: Copy `env.production.example` to `.env` and configure all required variables
- [ ] **Database**: Set up production PostgreSQL database with SSL enabled
- [ ] **Redis**: Set up production Redis instance with authentication
- [ ] **Stripe**: Configure live mode API keys and webhook endpoints
- [ ] **Supabase**: Set up production Supabase project
- [ ] **Email**: Configure production SMTP settings
- [ ] **CDN**: Set up CDN for static assets (if applicable)

### 2. Security Configuration
- [ ] **API Keys**: Generate strong, unique API keys for all services
- [ ] **JWT Secrets**: Generate cryptographically secure JWT secrets (min 32 chars)
- [ ] **Database Credentials**: Use strong passwords for database access
- [ ] **CORS**: Configure CORS to only allow your production domain
- [ ] **Rate Limiting**: Configure appropriate rate limits for production traffic
- [ ] **SSL/TLS**: Ensure all connections use HTTPS/TLS

### 3. Database Preparation
- [ ] **Migrations**: Run `npm run db:migrate:prod` to apply all migrations
- [ ] **Seeds**: Run `npm run db:seed:prod` to populate initial data
- [ ] **Backup**: Create initial database backup
- [ ] **Indexes**: Verify all database indexes are created
- [ ] **Constraints**: Ensure all foreign key constraints are in place

### 4. Stripe Configuration
- [ ] **Live Keys**: Configure `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` for live mode
- [ ] **Webhook**: Set up webhook endpoint at `https://yourdomain.com/api/v1/webhooks/stripe`
- [ ] **Webhook Secret**: Configure `STRIPE_WEBHOOK_SECRET` from Stripe dashboard
- [ ] **Products**: Create products and prices in Stripe dashboard
- [ ] **Test**: Verify webhook signature validation works

## Deployment Process

### 1. Pre-Deployment Checks
```bash
# Run all checks
npm run deploy:check

# Verify environment
npm run typecheck
npm run lint:check
npm run test:all

# Check database status
npm run db:migrate:status

# Build production
npm run build:prod
```

### 2. Database Migration
```bash
# Apply migrations (run this first)
npm run db:migrate:prod

# Verify migration status
npm run db:migrate:status

# Seed production data (if needed)
npm run db:seed:prod
```

### 3. Application Deployment
```bash
# Build and start production server
npm run build:prod
npm run start:prod

# Or with cluster mode
npm run start:prod:cluster
```

### 4. Health Checks
```bash
# Check application health
curl -f http://localhost:3001/healthz

# Check readiness
curl -f http://localhost:3001/ready

# Check liveness
curl -f http://localhost:3001/live

# Detailed health info
curl http://localhost:3001/health/detailed
```

## Post-Deployment Verification

### 1. Basic Functionality
- [ ] **Health Endpoints**: All health check endpoints return 200
- [ ] **API Endpoints**: Core API endpoints respond correctly
- [ ] **Authentication**: Login/logout functionality works
- [ ] **Database**: Database connections are stable
- [ ] **Redis**: Redis connections are stable
- [ ] **File Uploads**: File upload functionality works
- [ ] **Email**: Email sending works (test with a real email)

### 2. Stripe Integration
- [ ] **Payment Processing**: Test payment flow with Stripe test cards
- [ ] **Webhooks**: Verify webhook events are received and processed
- [ ] **Refunds**: Test refund functionality
- [ ] **Invoices**: Test invoice generation
- [ ] **Customer Management**: Test customer creation and updates

### 3. Security Verification
- [ ] **HTTPS**: All endpoints are accessible only via HTTPS
- [ ] **CORS**: CORS is properly configured
- [ ] **Rate Limiting**: Rate limiting is working
- [ ] **Input Validation**: All inputs are properly validated
- [ ] **Authentication**: Protected routes require authentication
- [ ] **Authorization**: Users can only access authorized resources

### 4. Performance Testing
- [ ] **Response Times**: API response times are acceptable (< 500ms)
- [ ] **Memory Usage**: Memory usage is stable
- [ ] **Database Performance**: Database queries are optimized
- [ ] **Redis Performance**: Redis operations are fast
- [ ] **File Upload**: File uploads work efficiently

### 5. Monitoring Setup
- [ ] **Sentry**: Error tracking is working
- [ ] **OpenTelemetry**: Tracing is configured
- [ ] **Logs**: Application logs are being generated
- [ ] **Metrics**: Performance metrics are being collected
- [ ] **Alerts**: Set up alerts for critical issues

## Rollback Procedure

### 1. Immediate Rollback
```bash
# Stop current application
pm2 stop real-estate-backend

# Rollback to previous version
git checkout <previous-commit-hash>
npm run build:prod
npm run start:prod

# Or restore from backup
npm run db:restore <backup-file>
```

### 2. Database Rollback
```bash
# If database changes need to be rolled back
# (This should be done carefully and may require manual intervention)
npm run db:migrate:status
# Manually revert problematic migrations
```

### 3. Configuration Rollback
```bash
# Revert environment variables
cp .env.backup .env

# Restart application
pm2 restart real-estate-backend
```

## Monitoring & Maintenance

### 1. Daily Checks
- [ ] **Health Status**: Check application health endpoints
- [ ] **Error Logs**: Review error logs for issues
- [ ] **Performance**: Monitor response times and memory usage
- [ ] **Database**: Check database connection status
- [ ] **Redis**: Check Redis connection status

### 2. Weekly Checks
- [ ] **Security Updates**: Check for security updates
- [ ] **Dependency Updates**: Review dependency updates
- [ ] **Backup Verification**: Verify backups are working
- [ ] **Performance Analysis**: Analyze performance trends
- [ ] **Error Analysis**: Analyze error patterns

### 3. Monthly Checks
- [ ] **Security Audit**: Perform security audit
- [ ] **Performance Review**: Review performance metrics
- [ ] **Capacity Planning**: Plan for capacity needs
- [ ] **Disaster Recovery**: Test disaster recovery procedures
- [ ] **Documentation**: Update documentation

## Emergency Procedures

### 1. Application Down
```bash
# Check application status
pm2 status

# Restart application
pm2 restart real-estate-backend

# Check logs
pm2 logs real-estate-backend

# If restart fails, check for issues
npm run health:check
```

### 2. Database Issues
```bash
# Check database connection
npm run db:migrate:status

# Check database logs
# (Depends on your database setup)

# Restore from backup if needed
npm run db:restore <latest-backup>
```

### 3. High Memory Usage
```bash
# Check memory usage
pm2 monit

# Restart application
pm2 restart real-estate-backend

# Check for memory leaks in logs
pm2 logs real-estate-backend --lines 1000
```

### 4. High CPU Usage
```bash
# Check CPU usage
pm2 monit

# Check for infinite loops or heavy operations
pm2 logs real-estate-backend --lines 1000

# Restart application
pm2 restart real-estate-backend
```

## Contact Information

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

## Post-Deploy Test Script

```bash
#!/bin/bash
# post-deploy-test.sh

echo "🧪 Running post-deployment tests..."

# Health checks
echo "Checking health endpoints..."
curl -f http://localhost:3001/healthz || exit 1
curl -f http://localhost:3001/ready || exit 1
curl -f http://localhost:3001/live || exit 1

# API tests
echo "Testing API endpoints..."
curl -f http://localhost:3001/api/v1/auth/health || exit 1
curl -f http://localhost:3001/api/v1/properties/health || exit 1

# Database test
echo "Testing database connection..."
npm run db:migrate:status || exit 1

# Redis test
echo "Testing Redis connection..."
redis-cli ping || exit 1

echo "✅ All post-deployment tests passed!"
```

## Deployment Commands Summary

```bash
# Full deployment sequence
npm run deploy:check
npm run db:migrate:prod
npm run build:prod
npm run start:prod
npm run health:check

# Quick health check
curl -f http://localhost:3001/healthz

# View logs
pm2 logs real-estate-backend

# Monitor performance
pm2 monit
```

---

**⚠️ Important Notes:**
- Always test in staging environment first
- Keep backups of database and configuration
- Monitor application closely after deployment
- Have rollback plan ready
- Document any issues encountered
- Update this checklist based on lessons learned
