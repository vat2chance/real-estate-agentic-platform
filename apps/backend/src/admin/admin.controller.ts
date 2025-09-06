import { 
  Controller, 
  Post, 
  Get, 
  Put, 
  Body, 
  Param, 
  UseGuards, 
  HttpCode, 
  HttpStatus,
  Query 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { AdminAuthGuard } from './guards/admin-auth.guard';
import { AdminLoginDto } from './dto/admin-login.dto';
import { AdminUserSupportDto } from './dto/admin-user-support.dto';
import { AdminUserManagementDto } from './dto/admin-user-management.dto';

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin login' })
  @ApiResponse({ 
    status: 200, 
    description: 'Admin successfully logged in',
    schema: {
      type: 'object',
      properties: {
        access_token: { type: 'string' },
        token_type: { type: 'string' },
        expires_in: { type: 'number' },
        user: {
          type: 'object',
          properties: {
            username: { type: 'string' },
            role: { type: 'string' }
          }
        }
      }
    }
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async adminLogin(@Body() adminLoginDto: AdminLoginDto) {
    return this.adminService.adminLogin(adminLoginDto);
  }

  @Get('dashboard')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get admin dashboard data' })
  @ApiResponse({ status: 200, description: 'Dashboard data retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getDashboard() {
    const [userManagement, systemHealth, supportRequests] = await Promise.all([
      this.adminService.getUserManagementData(),
      this.adminService.getSystemHealth(),
      this.adminService.getUserSupportRequests()
    ]);

    return {
      userManagement,
      systemHealth,
      supportRequests: supportRequests.slice(0, 5), // Show only recent requests
      timestamp: new Date().toISOString(),
    };
  }

  @Get('support-requests')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all user support requests' })
  @ApiQuery({ name: 'status', required: false, enum: ['pending', 'in_progress', 'urgent', 'resolved'] })
  @ApiQuery({ name: 'priority', required: false, enum: ['low', 'medium', 'high', 'urgent'] })
  @ApiResponse({ status: 200, description: 'Support requests retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getSupportRequests(
    @Query('status') status?: string,
    @Query('priority') priority?: string
  ) {
    return this.adminService.getUserSupportRequests();
  }

  @Put('support-requests/:id')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user support request' })
  @ApiResponse({ status: 200, description: 'Support request updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Support request not found' })
  async updateSupportRequest(
    @Param('id') id: string,
    @Body() updateDto: AdminUserSupportDto
  ) {
    return this.adminService.updateUserSupportRequest(id, updateDto);
  }

  @Get('users/:id')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get detailed user information' })
  @ApiResponse({ status: 200, description: 'User details retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserDetails(@Param('id') userId: string) {
    return this.adminService.getUserDetails(userId);
  }

  @Put('users/:id')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user status and role' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async updateUserStatus(
    @Param('id') userId: string,
    @Body() updateDto: AdminUserManagementDto
  ) {
    return this.adminService.updateUserStatus(userId, updateDto);
  }

  @Get('system/health')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get system health status' })
  @ApiResponse({ status: 200, description: 'System health retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getSystemHealth() {
    return this.adminService.getSystemHealth();
  }

  @Get('system/error-logs')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get system error logs' })
  @ApiResponse({ status: 200, description: 'Error logs retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getErrorLogs() {
    return this.adminService.getErrorLogs();
  }

  @Get('analytics/users')
  @UseGuards(AdminAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user analytics' })
  @ApiQuery({ name: 'period', required: false, enum: ['day', 'week', 'month', 'year'] })
  @ApiResponse({ status: 200, description: 'User analytics retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getUserAnalytics(@Query('period') period: string = 'month') {
    // This would implement user analytics based on the period
    const now = new Date();
    const startDate = new Date();
    
    switch (period) {
      case 'day':
        startDate.setDate(now.getDate() - 1);
        break;
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    // Placeholder analytics - implement real analytics here
    return {
      period,
      startDate: startDate.toISOString(),
      endDate: now.toISOString(),
      newUsers: Math.floor(Math.random() * 100),
      activeUsers: Math.floor(Math.random() * 500),
      totalUsers: await this.adminService.getUserManagementData().then(data => data.totalUsers),
    };
  }
}
