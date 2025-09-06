import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PrismaService } from '../common/database/prisma.service';
import { ContactFormDto } from './dto/contact-form.dto';

@ApiTags('contact')
@Controller('contact')
export class ContactFormController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('submit')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit a contact form/support request' })
  @ApiResponse({ 
    status: 201, 
    description: 'Contact form submitted successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        message: { type: 'string' }
      }
    }
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async submitContactForm(@Body() contactFormDto: ContactFormDto) {
    const contactForm = await this.prisma.contactForm.create({
      data: {
        name: contactFormDto.name,
        email: contactFormDto.email,
        subject: contactFormDto.subject,
        message: contactFormDto.message,
        category: contactFormDto.category || 'general',
        status: 'pending',
        priority: 'medium',
      },
    });

    return {
      id: contactForm.id,
      message: 'Your message has been submitted successfully. We will get back to you soon.',
    };
  }
}
