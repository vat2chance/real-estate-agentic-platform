import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsArray, IsEnum, IsDateString, ValidateNested, IsUrl } from 'class-validator';
import { Type } from 'class-transformer';
import { AdPlacement, AdType, PricingModel } from '@prisma/client';

export class AdDataDto {
  @ApiProperty({ description: 'Title of the ad' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Description of the ad' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'URL of the ad image' })
  @IsUrl()
  imageUrl: string;

  @ApiProperty({ description: 'Target URL where users will be redirected' })
  @IsUrl()
  targetUrl: string;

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

  @ApiProperty({ description: 'Start date of the ad campaign' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'End date of the ad campaign' })
  @IsDateString()
  endDate: string;
}

export class AdPurchaseDto {
  @ApiProperty({ description: 'Name of the ad campaign' })
  @IsString()
  campaignName: string;

  @ApiProperty({ description: 'Description of the ad campaign', required: false })
  @IsOptional()
  @IsString()
  campaignDescription?: string;

  @ApiProperty({ 
    type: [AdDataDto],
    description: 'Array of ads in the campaign'
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AdDataDto)
  ads: AdDataDto[];

  @ApiProperty({ description: 'Total budget for the campaign' })
  @IsNumber()
  totalBudget: number;

  @ApiProperty({ description: 'Daily budget limit', required: false })
  @IsOptional()
  @IsNumber()
  dailyBudget?: number;

  @ApiProperty({ 
    description: 'Targeting options for the campaign',
    required: false
  })
  @IsOptional()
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
