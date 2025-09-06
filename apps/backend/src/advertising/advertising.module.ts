import { Module } from '@nestjs/common';
import { AdvertisingController } from './advertising.controller';
import { AdvertisingService } from './advertising.service';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { DynamicPricingController } from './dynamic-pricing.controller';
import { DynamicPricingService } from './dynamic-pricing.service';
import { DatabaseModule } from '../common/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [
    AdvertisingController,
    AnalyticsController,
    PaymentController,
    DynamicPricingController
  ],
  providers: [
    AdvertisingService,
    AnalyticsService,
    PaymentService,
    DynamicPricingService
  ],
  exports: [
    AdvertisingService,
    AnalyticsService,
    PaymentService,
    DynamicPricingService
  ],
})
export class AdvertisingModule {}
