import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsEnum } from 'class-validator';

export class AddPaymentMethodDto {
  @ApiProperty({ 
    enum: ['card', 'bank_account', 'paypal'],
    description: 'Type of payment method'
  })
  @IsEnum(['card', 'bank_account', 'paypal'])
  type: 'card' | 'bank_account' | 'paypal';

  @ApiProperty({ description: 'Stripe payment method token' })
  @IsString()
  token: string;

  @ApiProperty({ description: 'Set as default payment method', required: false })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
