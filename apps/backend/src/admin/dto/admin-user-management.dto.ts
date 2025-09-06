import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum UserRole {
  USER = 'user',
  AGENT = 'agent',
  ADMIN = 'admin',
  MODERATOR = 'moderator'
}

export class AdminUserManagementDto {
  @ApiProperty({
    description: 'Whether the user account is active',
    example: true
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({
    description: 'Whether the user account is verified',
    example: true
  })
  @IsBoolean()
  @IsOptional()
  isVerified?: boolean;

  @ApiProperty({
    description: 'User role in the system',
    enum: UserRole,
    example: UserRole.AGENT
  })
  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;

  @ApiProperty({
    description: 'Admin notes about the user',
    example: 'User upgraded to agent role after completing verification process.',
    required: false
  })
  @IsString()
  @IsOptional()
  adminNotes?: string;
}
