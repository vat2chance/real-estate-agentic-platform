import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum SupportStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  URGENT = 'urgent',
  RESOLVED = 'resolved'
}

export enum SupportPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export class AdminUserSupportDto {
  @ApiProperty({
    description: 'Support request status',
    enum: SupportStatus,
    example: SupportStatus.IN_PROGRESS
  })
  @IsEnum(SupportStatus)
  @IsNotEmpty()
  status: SupportStatus;

  @ApiProperty({
    description: 'Admin notes about the support request',
    example: 'Issue identified as payment processing problem. Contacted user for additional details.',
    required: false
  })
  @IsString()
  @IsOptional()
  adminNotes?: string;

  @ApiProperty({
    description: 'Support request priority',
    enum: SupportPriority,
    example: SupportPriority.HIGH,
    required: false
  })
  @IsEnum(SupportPriority)
  @IsOptional()
  priority?: SupportPriority;

  @ApiProperty({
    description: 'Admin assigned to handle this request',
    example: 'admin@realestateagentic.com',
    required: false
  })
  @IsString()
  @IsOptional()
  assignedTo?: string;
}
