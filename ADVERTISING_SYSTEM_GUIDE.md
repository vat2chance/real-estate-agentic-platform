# Reel Estate Advertising System Guide

## Overview

The Reel Estate advertising system is a comprehensive platform that allows businesses to purchase and manage advertising space across the real estate platform. The system includes dynamic pricing, advanced targeting, real-time analytics, and multiple ad formats.

## Features

### 🎯 **Ad Placements**
- **Homepage Placements**: Hero banner, sidebar, feed, and bottom placements
- **Property Pages**: Detail pages, search results, and listing pages
- **Agent Pages**: Profile pages and directory listings
- **News & Content**: Article pages and news listings
- **Mobile**: Banner ads and interstitials
- **Video**: Pre-roll, mid-roll, and post-roll ads
- **Email**: Header, footer, and sidebar placements

### 💰 **Pricing Models**
- **CPM (Cost Per Mille)**: Pay per 1,000 impressions
- **CPC (Cost Per Click)**: Pay per click
- **CPA (Cost Per Acquisition)**: Pay per conversion
- **Fixed**: One-time payment for the duration
- **Daily**: Daily rate pricing

### 🎨 **Ad Types**
- **Banner**: Traditional display ads
- **Display**: Rich media display ads
- **Video**: Video advertisements
- **Sponsored Content**: Native content integration
- **Native**: Seamlessly integrated ads
- **Popup**: Popup advertisements
- **Interstitial**: Full-screen ads
- **Floating**: Floating ad units

### 📊 **Dynamic Pricing**
- **Demand-Based**: Prices adjust based on current ad inventory
- **Seasonal**: Seasonal multipliers for real estate market cycles
- **Quality-Based**: Pricing based on ad quality scores
- **Targeting**: Premium pricing for advanced targeting options

## System Architecture

### Backend Components

#### Database Models
```prisma
model Advertiser {
  id          String   @id @default(cuid())
  userId      String   @unique
  companyName String
  // ... billing and contact information
}

model AdCampaign {
  id          String   @id @default(cuid())
  advertiserId String
  name        String
  totalBudget Float
  // ... campaign settings and targeting
}

model Ad {
  id          String   @id @default(cuid())
  campaignId  String
  title       String
  placement   AdPlacement
  type        AdType
  // ... ad content and performance metrics
}

model AdPricing {
  id          String   @id @default(cuid())
  placement   AdPlacement
  type        AdType
  basePrice   Float
  // ... dynamic pricing factors
}
```

#### Services
- **AdvertisingService**: Core business logic for ad management
- **PricingService**: Dynamic pricing calculations
- **AnalyticsService**: Performance tracking and reporting
- **PaymentService**: Payment processing integration

#### API Endpoints
```
GET  /api/v1/advertising/placements     # Get available placements
POST /api/v1/advertising/pricing        # Calculate pricing
POST /api/v1/advertising/purchase       # Purchase ad space
GET  /api/v1/advertising/ads/:placement # Get active ads
POST /api/v1/advertising/track/impression # Track impressions
POST /api/v1/advertising/track/click    # Track clicks
```

### Frontend Components

#### Core Components
- **AdPurchaseModal**: Multi-step ad purchase flow
- **PricingCalculator**: Real-time pricing calculations
- **AdBanner**: Standard banner ad display
- **NativeAd**: Native content integration
- **FloatingAd**: Floating ad units
- **AdPlacement**: Dynamic ad placement component

#### Pages
- **Advertise Page**: Main advertising landing page
- **Admin Ads Page**: Ad management dashboard
- **Pricing Calculator**: Interactive pricing tool

## Usage Guide

### For Advertisers

#### 1. Accessing the Advertising Platform
- Navigate to `/advertise` or click "Advertise" in the main navigation
- View available placements and pricing information
- Use the pricing calculator to estimate costs

#### 2. Purchasing Ad Space
1. Click "Start Advertising" or "Purchase Ad Space"
2. Complete the 3-step purchase process:
   - **Step 1**: Choose placement and ad type
   - **Step 2**: Create ad content (title, description, image, target URL)
   - **Step 3**: Provide advertiser information and budget
3. Submit the request for approval

#### 3. Managing Campaigns
- Access the admin dashboard at `/admin/ads`
- View campaign performance and analytics
- Pause, resume, or modify active campaigns
- Track spending and ROI

### For Administrators

#### 1. Ad Management
- Review and approve pending ad requests
- Monitor active campaigns and performance
- Manage pricing and placement availability
- Handle advertiser support requests

#### 2. Pricing Management
- Adjust base pricing for different placements
- Set seasonal multipliers
- Configure demand-based pricing
- Manage special pricing for premium advertisers

## Pricing Structure

### Base Pricing by Placement

| Placement | Type | Min Price | Max Price | CPM |
|-----------|------|-----------|-----------|-----|
| Homepage Hero | Banner | $500 | $3,000 | $25 |
| Homepage Sidebar | Banner | $200 | $1,500 | $15 |
| Homepage Feed | Native | $300 | $2,000 | $18 |
| Property Detail | Banner | $100 | $800 | $8 |
| Mobile Banner | Banner | $100 | $800 | $8 |
| Video Pre-roll | Video | $100 | $600 | $12 |

### Dynamic Pricing Factors

#### Demand Multiplier (0.8x - 1.5x)
- Based on current ad inventory for the placement
- Higher demand = higher prices
- Real-time adjustment based on available slots

#### Seasonal Multiplier (0.8x - 1.3x)
- Spring/Summer: 1.1x - 1.3x (peak real estate season)
- Fall/Winter: 0.8x - 1.0x (slower season)

#### Targeting Multiplier (1.0x - 1.5x)
- Basic targeting: 1.0x
- Demographic targeting: +0.1x
- Interest targeting: +0.1x
- Location targeting: +0.1x
- Device targeting: +0.05x

### Estimated Performance Metrics

| Placement | Daily Reach | CTR | Avg. CPM |
|-----------|-------------|-----|----------|
| Homepage Hero | 10,000 | 2.5% | $25 |
| Homepage Sidebar | 8,000 | 1.8% | $15 |
| Homepage Feed | 12,000 | 2.8% | $18 |
| Property Detail | 5,000 | 2.0% | $8 |
| Mobile Banner | 15,000 | 1.5% | $8 |

## Technical Implementation

### Frontend Integration

#### Adding Ad Placements to Pages
```tsx
import AdPlacement from '../components/advertising/AdPlacement';
import { AdPlacement as AdPlacementType } from '../types/advertising';

// In your page component
<AdPlacement 
  placement={AdPlacementType.HOMEPAGE_SIDEBAR}
  className="w-full"
  onAdClick={(ad) => console.log('Ad clicked:', ad.id)}
/>
```

#### Tracking Ad Interactions
```tsx
// Track impressions
await fetch('/api/v1/advertising/track/impression', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    adId: 'ad-123',
    userId: 'user-456',
    metadata: {
      ipAddress: '192.168.1.1',
      userAgent: 'Mozilla/5.0...',
      referrer: 'https://example.com'
    }
  })
});

// Track clicks
await fetch('/api/v1/advertising/track/click', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    adId: 'ad-123',
    userId: 'user-456',
    metadata: { /* click data */ }
  })
});
```

### Backend Integration

#### Initializing Pricing Data
```typescript
// Run this to set up default pricing
await advertisingService.initializePricingData();
```

#### Creating Ad Campaigns
```typescript
const campaign = await advertisingService.purchaseAdSpace({
  advertiserId: 'advertiser-123',
  campaignName: 'Summer Property Campaign',
  ads: [{
    title: 'Luxury Properties Available',
    description: 'Exclusive listings in prime locations',
    imageUrl: 'https://example.com/ad.jpg',
    targetUrl: 'https://example.com/properties',
    placement: AdPlacement.HOMEPAGE_HERO,
    type: AdType.BANNER,
    pricingModel: PricingModel.CPM,
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-08-31')
  }],
  totalBudget: 5000,
  dailyBudget: 200
});
```

## Analytics and Reporting

### Key Metrics
- **Impressions**: Number of times ads are displayed
- **Clicks**: Number of clicks on ads
- **CTR (Click-Through Rate)**: Clicks / Impressions
- **CPM**: Cost per 1,000 impressions
- **CPC**: Cost per click
- **CPA**: Cost per acquisition
- **Spend**: Total amount spent
- **Reach**: Unique users reached
- **Frequency**: Average impressions per user

### Reporting Dashboard
- Real-time performance metrics
- Campaign comparison tools
- ROI analysis
- Audience insights
- Geographic performance data

## Security and Compliance

### Data Protection
- GDPR compliance for EU users
- CCPA compliance for California users
- Secure payment processing
- Advertiser data encryption

### Content Moderation
- Automated content screening
- Manual review process
- Advertiser verification
- Policy enforcement

### Fraud Prevention
- Click fraud detection
- Impression validation
- Bot traffic filtering
- Advertiser verification

## Best Practices

### For Advertisers
1. **Create Compelling Content**: Use high-quality images and clear messaging
2. **Target Effectively**: Use demographic and interest targeting
3. **Monitor Performance**: Track metrics and optimize campaigns
4. **Test Different Placements**: Experiment with various ad positions
5. **Set Realistic Budgets**: Start with smaller budgets and scale up

### For Developers
1. **Implement Proper Tracking**: Ensure all ad interactions are tracked
2. **Handle Errors Gracefully**: Provide fallbacks for failed ad loads
3. **Optimize Performance**: Minimize impact on page load times
4. **Test Thoroughly**: Verify ads display correctly across devices
5. **Monitor Analytics**: Track ad performance and user experience

## Advanced Features

### ✅ **Analytics & Tracking System**
- **Real-time Analytics**: Live performance monitoring
- **Advanced Metrics**: CTR, CPM, CPC, CPA, reach, frequency
- **Time Series Analysis**: Performance trends over time
- **Demographic Insights**: Age, gender, location, device breakdown
- **Placement Performance**: Comparative analysis across ad placements
- **Export Capabilities**: CSV and JSON data export
- **Custom Dashboards**: Configurable analytics views

### ✅ **Payment Processing Integration**
- **Stripe Integration**: Secure payment processing
- **Multiple Payment Methods**: Credit cards, bank transfers, PayPal
- **Automated Billing**: Campaign-based payment processing
- **Refund Management**: Full and partial refund capabilities
- **Invoice Generation**: Automated invoice creation
- **Payment History**: Complete transaction tracking
- **Fraud Prevention**: Advanced security measures

### ✅ **Dynamic Pricing Engine**
- **Demand-Based Pricing**: Real-time price adjustments
- **Seasonal Multipliers**: Market cycle optimization
- **Competition Analysis**: Competitor bid monitoring
- **Quality Scoring**: Performance-based pricing
- **Time-Based Pricing**: Peak hour optimization
- **Pricing Forecasts**: AI-powered price predictions
- **Market Insights**: Comprehensive market analysis

### Future Enhancements

### Planned Features
- **AI-Powered Optimization**: Automatic bid optimization
- **Advanced Targeting**: Machine learning-based audience targeting
- **Video Ad Formats**: Enhanced video advertising options
- **Cross-Platform Integration**: Mobile app advertising
- **Real-Time Bidding**: Programmatic advertising marketplace

### Integration Opportunities
- **CRM Integration**: Connect with customer relationship management systems
- **Email Marketing**: Integrate with email marketing platforms
- **Social Media**: Cross-platform advertising campaigns
- **Analytics Platforms**: Integration with Google Analytics, etc.

## Support and Resources

### Documentation
- API documentation: `/api/v1/docs`
- Component library: `/components/advertising/`
- Type definitions: `/types/advertising.ts`

### Support Channels
- Email: advertising@reelestate.com
- Phone: 1-800-REEL-ADS
- Live Chat: Available on the advertise page
- Help Center: `/help/advertising`

### Training Resources
- Video tutorials
- Best practices guide
- Case studies
- Webinar series

---

*This advertising system is designed to provide a comprehensive, scalable solution for monetizing the Reel Estate platform while delivering value to both advertisers and users.*
