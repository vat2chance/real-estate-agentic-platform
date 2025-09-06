import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../common/database/prisma.service';
import { AdminLoginDto } from './dto/admin-login.dto';
import { AdminUserSupportDto } from './dto/admin-user-support.dto';
import { AdminUserManagementDto } from './dto/admin-user-management.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async adminLogin(adminLoginDto: AdminLoginDto) {
    const { username, password } = adminLoginDto;

    // Check if admin exists (you can store admin credentials in env or database)
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (username !== adminUsername) {
      throw new UnauthorizedException('Invalid admin credentials');
    }

    // For now, allow plain text password comparison in both dev and production
    // In a real production environment, you should hash the admin password and store it securely
    let isPasswordValid = false;
    
    // Check if the stored password is already hashed (starts with $2a$ or $2b$)
    if (adminPassword.startsWith('$2a$') || adminPassword.startsWith('$2b$')) {
      // Password is hashed, use bcrypt.compare
      isPasswordValid = await bcrypt.compare(password, adminPassword);
    } else {
      // Password is plain text, compare directly
      isPasswordValid = password === adminPassword;
    }

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid admin credentials');
    }

    // Generate JWT token
    const payload = { 
      username: adminUsername, 
      role: 'admin',
      sub: 'admin-user'
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      token_type: 'bearer',
      expires_in: 86400, // 24 hours
      user: {
        username: adminUsername,
        role: 'admin',
      },
    };
  }

  async getUserSupportRequests() {
    // Get contact form submissions as support requests
    return this.prisma.contactForm.findMany({
      take: 50,
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async updateUserSupportRequest(id: string, updateDto: AdminUserSupportDto) {
    const contactForm = await this.prisma.contactForm.findUnique({
      where: { id }
    });

    if (!contactForm) {
      throw new NotFoundException('Contact form submission not found');
    }

    return this.prisma.contactForm.update({
      where: { id },
      data: {
        status: updateDto.status,
        priority: updateDto.priority,
        assignedTo: updateDto.assignedTo,
        notes: updateDto.adminNotes,
        updatedAt: new Date(),
      },
    });
  }

  async getUserManagementData() {
    const [users, properties, posts] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.property.count(),
      this.prisma.post.count(),
    ]);

    return {
      totalUsers: users,
      totalProperties: properties,
      totalPosts: posts,
      activeSupportRequests: await this.prisma.contactForm.count({
        where: { status: { not: 'resolved' } }
      }),
    };
  }

  async getUserDetails(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        posts: {
          take: 10,
          orderBy: { createdAt: 'desc' }
        },
        properties: {
          take: 10,
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateUserStatus(userId: string, updateDto: AdminUserManagementDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Update only the fields that exist in the User model
    const updateData: any = {};
    
    if (updateDto.isActive !== undefined) {
      updateData.isActive = updateDto.isActive;
    }
    
    if (updateDto.isVerified !== undefined) {
      updateData.isVerified = updateDto.isVerified;
    }

    // Note: role field doesn't exist in User model, so we skip it
    // You would need to add this field to the schema if you want role management

    return this.prisma.user.update({
      where: { id: userId },
      data: updateData,
    });
  }

  async getSystemHealth() {
    try {
      // Check database connection
      await this.prisma.$queryRaw`SELECT 1`;
      
      // Check Redis connection (if available)
      // Add Redis health check here if needed

      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        services: {
          database: 'healthy',
          redis: 'healthy', // Placeholder
          api: 'healthy',
        }
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error.message,
        services: {
          database: 'unhealthy',
          redis: 'unknown',
          api: 'healthy',
        }
      };
    }
  }

  async getErrorLogs() {
    // This would typically connect to your logging service
    // For now, return a placeholder
    return {
      message: 'Error logs would be retrieved from your logging service',
      recentErrors: [],
      totalErrors: 0,
    };
  }
}
