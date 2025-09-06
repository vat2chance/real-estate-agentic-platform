# Admin System Guide

## Overview

The Admin System provides comprehensive administrative capabilities for the Reel Estate platform, enabling administrators to manage users, handle support requests, monitor system health, and maintain platform integrity.

## Features

### 🔐 Authentication
- **Secure Admin Login**: JWT-based authentication with role-based access control
- **Default Credentials**: 
  - Username: `admin`
  - Password: `admin123`
  - **⚠️ IMPORTANT**: Change these credentials in production!

### 📊 Dashboard
- **User Statistics**: Total users, properties, posts, and active support requests
- **System Health**: Real-time monitoring of database, Redis, and API services
- **Recent Support Requests**: Quick overview of pending and urgent issues

### 👥 User Management
- **User Overview**: View detailed user information including profiles, posts, and properties
- **Status Management**: Activate/deactivate user accounts, verify users, manage roles
- **Role Assignment**: Assign roles (user, agent, admin, moderator)
- **Admin Notes**: Add internal notes about users for team reference

### 🆘 Support Management
- **Request Tracking**: Monitor all user support requests with status and priority
- **Status Updates**: Update request status (pending, in_progress, urgent, resolved)
- **Priority Management**: Set and adjust request priority levels
- **Assignment**: Assign support requests to specific admin team members
- **Admin Notes**: Add internal notes and resolution details

### 🖥️ System Management
- **Health Monitoring**: Real-time system status and service health checks
- **Error Logs**: Access to system error logs and debugging information
- **Performance Metrics**: Monitor system performance and resource usage

### 📈 Analytics
- **User Analytics**: Track user growth and activity over different time periods
- **Platform Metrics**: Monitor property listings, posts, and engagement

## Access

### Frontend Access
- **URL**: `/admin`
- **Navigation**: Click the shield icon (🛡️) in the top navigation bar
- **Mobile**: Available in the mobile navigation menu

### Backend API
- **Base URL**: `/api/v1/admin`
- **Authentication**: Bearer token required for all endpoints
- **Documentation**: Available at `/api/v1/docs` when backend is running

## API Endpoints

### Authentication
```
POST /api/v1/admin/login
```

### Dashboard
```
GET /api/v1/admin/dashboard
```

### Support Management
```
GET /api/v1/admin/support-requests
PUT /api/v1/admin/support-requests/:id
```

### User Management
```
GET /api/v1/admin/users/:id
PUT /api/v1/admin/users/:id
```

### System Management
```
GET /api/v1/admin/system/health
GET /api/v1/admin/system/error-logs
```

### Analytics
```
GET /api/v1/admin/analytics/users?period=month
```

## Usage Examples

### Handling a Support Request

1. **Login** to the admin dashboard
2. **Navigate** to the Support tab
3. **Review** the request details and user information
4. **Update** the status to "in_progress"
5. **Set** appropriate priority level
6. **Add** admin notes with your findings
7. **Assign** to yourself or another team member
8. **Resolve** the issue and update status to "resolved"

### Managing User Accounts

1. **Access** user details from the Users tab
2. **Review** user activity and history
3. **Verify** user identity if needed
4. **Update** user role (e.g., promote to agent)
5. **Add** admin notes for future reference
6. **Monitor** user behavior for compliance

### System Health Check

1. **Check** the dashboard for system status
2. **Review** service health indicators
3. **Investigate** any unhealthy services
4. **Check** error logs for issues
5. **Take** corrective action if needed

## Security Considerations

### Authentication
- **JWT Tokens**: 24-hour expiration for security
- **Role Validation**: All endpoints verify admin role
- **Secure Headers**: Bearer token authentication required

### Access Control
- **Admin Only**: All endpoints require admin authentication
- **Role-Based**: Future expansion for different admin levels
- **Audit Trail**: All admin actions are logged

### Production Setup
- **Change Defaults**: Update admin credentials immediately
- **Environment Variables**: Use secure environment variables
- **HTTPS**: Ensure all admin access is over HTTPS
- **Rate Limiting**: Admin endpoints are rate-limited

## Troubleshooting

### Common Issues

#### Backend Connection Failed
- **Check** if backend is running on port 3001
- **Verify** environment variables are set
- **Check** firewall and network settings

#### Authentication Errors
- **Verify** admin credentials
- **Check** JWT secret configuration
- **Ensure** token hasn't expired

#### Database Connection Issues
- **Check** PostgreSQL connection
- **Verify** database credentials
- **Check** Prisma configuration

### Debug Mode

Enable debug logging for the backend:
```bash
DEBUG=nest* npm run start:dev
```

### Health Check

Monitor system health:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/api/v1/admin/system/health
```

## Development

### Adding New Admin Features

1. **Create** new DTOs in `src/admin/dto/`
2. **Add** methods to `AdminService`
3. **Create** endpoints in `AdminController`
4. **Update** frontend admin page
5. **Test** with admin authentication

### Customizing Admin Roles

1. **Update** `UserRole` enum in DTOs
2. **Modify** `AdminAuthGuard` for role checks
3. **Update** frontend role management
4. **Test** role-based access control

## Best Practices

### Support Management
- **Respond Quickly**: Acknowledge requests within 24 hours
- **Set Clear Status**: Use consistent status updates
- **Document Everything**: Add detailed admin notes
- **Follow Up**: Ensure resolution is complete

### User Management
- **Verify Identity**: Confirm user information before changes
- **Document Changes**: Add notes for all modifications
- **Monitor Activity**: Watch for suspicious behavior
- **Maintain Privacy**: Handle user data securely

### System Monitoring
- **Regular Checks**: Monitor system health daily
- **Proactive Maintenance**: Address issues before they escalate
- **Performance Tracking**: Monitor response times and resource usage
- **Backup Verification**: Ensure data integrity

## Future Enhancements

### Planned Features
- **Advanced Analytics**: More detailed user and platform metrics
- **Bulk Operations**: Mass user management capabilities
- **Automated Alerts**: System health notifications
- **Audit Logs**: Comprehensive action tracking
- **Multi-Admin Support**: Team collaboration features

### Integration Opportunities
- **Monitoring Tools**: Prometheus, Grafana integration
- **Logging Services**: ELK stack, Splunk integration
- **Support Tools**: Zendesk, Intercom integration
- **Analytics Platforms**: Google Analytics, Mixpanel integration

## Support

For technical support with the admin system:
1. **Check** this documentation first
2. **Review** system health and error logs
3. **Contact** the development team
4. **Provide** detailed error information and steps to reproduce

---

**Note**: This admin system is designed for platform administrators and support staff. All actions are logged and should be performed responsibly and in accordance with platform policies and data protection regulations.
