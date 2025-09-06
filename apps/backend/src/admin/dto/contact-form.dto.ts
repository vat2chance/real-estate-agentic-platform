import { IsString, IsNotEmpty, IsEmail, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ContactFormDto {
  @ApiProperty({
    description: 'Full name of the person submitting the form',
    example: 'John Doe',
    minLength: 2
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @ApiProperty({
    description: 'Email address for contact',
    example: 'john.doe@example.com'
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Subject of the message',
    example: 'Technical Support Request',
    minLength: 5
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  subject: string;

  @ApiProperty({
    description: 'Detailed message content',
    example: 'I am experiencing issues with the property search feature...',
    minLength: 10
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  message: string;

  @ApiProperty({
    description: 'Category of the request',
    example: 'support',
    required: false,
    enum: ['support', 'general', 'technical', 'billing', 'feature_request', 'bug_report']
  })
  @IsOptional()
  @IsString()
  category?: string;
}
