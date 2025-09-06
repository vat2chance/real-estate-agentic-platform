import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, Min } from 'class-validator';

export class RefundPaymentDto {
  @ApiProperty({ description: 'Refund amount (optional, defaults to full amount)', required: false })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  amount?: number;
}
