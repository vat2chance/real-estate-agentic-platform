import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsObject, IsArray } from 'class-validator';
import { AdPlacement, AdType, PricingModel } from '@prisma/client';

export class AdPricingDto {
  @ApiProperty({ 
    enum: AdPlacement,
    description: 'The placement where the ad will be displayed'
  })
  @IsEnum(AdPlacement)
  placement: AdPlacement;

  @ApiProperty({ 
    enum: AdType,
    description: 'The type of ad'
  })
  @IsEnum(AdType)
  type: AdType;

  @ApiProperty({ 
    enum: PricingModel,
    description: 'The pricing model for the ad'
  })
  @IsEnum(PricingModel)
  pricingModel: PricingModel;

  @ApiProperty({ 
    description: 'Duration of the ad campaign in days',
    minimum: 1,
    maximum: 365
  })
  @IsNumber()
  duration: number;

  @ApiProperty({ 
    description: 'Targeting options for the ad',
    required: false
  })
  @IsOptional()
  @IsObject()
  targeting?: {
    demographics?: {
      ageRange?: [number, number];
      gender?: 'male' | 'female' | 'all';
      income?: string[];
    };
    interests?: string[];
    locations?: {
      countries?: string[];
      states?: string[];
      cities?: string[];
    };
    devices?: string[];
  };
}
