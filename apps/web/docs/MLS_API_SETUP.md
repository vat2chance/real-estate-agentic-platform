# MLS API Integration Setup Guide

This guide explains how to set up and use the MLS (Multiple Listing Service) API integration in your Real Estate Agentic SaaS application.

## Overview

The MLS API integration provides access to real-time property listings, market data, and analytics. It includes:

- **Property Search**: Advanced search with filters for price, location, property type, etc.
- **Featured Listings**: Premium properties handpicked by the team
- **Recent Listings**: Latest properties added to the MLS
- **Market Analytics**: Comprehensive market insights and trends
- **Property Details**: Detailed information including images, agent details, and property history

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   MLS API       │    │   MLS Provider  │
│   Components    │◄──►│   Service       │◄──►│   (MLSListings, │
│                 │    │                 │    │    CRMLS, etc.) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# MLS API Configuration
NEXT_PUBLIC_MLS_API_URL=https://your-mls-provider.com/api/v1
NEXT_PUBLIC_MLS_API_KEY=your-actual-api-key

# Development settings
NODE_ENV=development
```

### 2. MLS Provider Selection

Choose from supported MLS providers:

- **MLSListings** - Northern California
- **CRMLS** - California Regional MLS
- **BrightMLS** - Mid-Atlantic region
- **MLSGrid** - National coverage
- **RealTracs** - Tennessee
- **MetroList** - Sacramento region
- **CRS Data** - National coverage
- **CoreLogic** - National coverage

### 3. API Key Registration

1. Visit your chosen MLS provider's website
2. Register for a developer account
3. Request API access and credentials
4. Add your API key to the environment variables

## Configuration

### MLS Configuration File

The configuration is centralized in `app/config/mls.ts`:

```typescript
export const MLS_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_MLS_API_URL,
  API_KEY: process.env.NEXT_PUBLIC_MLS_API_KEY,
  CACHE_TIMEOUT: 5 * 60 * 1000, // 5 minutes
  // ... more settings
}
```

### Cache Settings

- **Cache Timeout**: 5 minutes (configurable)
- **Cache Strategy**: In-memory Map with timestamp validation
- **Cache Keys**: Based on endpoint, method, and request parameters

### Rate Limiting

- **Requests per minute**: 60
- **Requests per hour**: 1000
- **Configurable** in the MLS configuration

## Usage Examples

### 1. Search Properties

```typescript
import { mlsApi } from '../services/mlsApi'

const searchFilters = {
  query: 'San Francisco',
  minPrice: 500000,
  maxPrice: 2000000,
  beds: 2,
  baths: 2,
  propertyType: 'Condo'
}

const results = await mlsApi.searchListings(searchFilters)
```

### 2. Get Featured Listings

```typescript
const featured = await mlsApi.getFeaturedListings(10)
```

### 3. Get Market Statistics

```typescript
const stats = await mlsApi.getMarketStats('San Francisco', 'CA')
```

### 4. Contact Agent

```typescript
await mlsApi.contactAgent('listing-id', {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '(555) 123-4567',
  message: 'I\'m interested in this property'
})
```

## Components

### MLSSearch Component

The main search component with advanced filters:

- **Search Bar**: Address, city, or MLS number search
- **Filters**: Price range, beds, baths, property type, listing type, status
- **Results**: Grid layout with property cards
- **Actions**: Favorite, contact agent, share

### Featured Listings

Premium properties displayed in a grid:

- **Loading States**: Skeleton loaders while fetching data
- **Error Handling**: Fallback to mock data if API fails
- **Responsive Design**: Adapts to different screen sizes

### Recent Listings

Latest MLS additions with market timing:

- **Days on Market**: Shows how long properties have been listed
- **Real-time Updates**: Fetches latest data on component mount
- **Performance**: Optimized with pagination and caching

### Market Analytics

Comprehensive market insights:

- **Price Trends**: Year-over-year price changes
- **Inventory Analysis**: Market supply and demand
- **Neighborhood Data**: Top performing areas
- **Market Direction**: Upward/downward trends

## Error Handling

### API Failures

The system gracefully handles API failures:

1. **Primary Attempt**: Try real MLS API
2. **Fallback**: Use mock data if API fails
3. **User Notification**: Clear error messages
4. **Retry Logic**: Automatic retry for transient failures

### Common Error Scenarios

- **Network Issues**: Connection timeouts and failures
- **Authentication**: Invalid or expired API keys
- **Rate Limiting**: Too many requests
- **Data Validation**: Invalid search parameters

## Development vs Production

### Development Mode

- **Mock Data**: Uses simulated MLS data
- **Fast Response**: No network delays
- **No API Limits**: Unlimited testing
- **Debug Information**: Detailed logging

### Production Mode

- **Real API**: Connects to actual MLS providers
- **Live Data**: Real-time property information
- **API Limits**: Respects rate limiting
- **Performance**: Optimized for production use

## Testing

### Unit Tests

```bash
npm run test:mls
```

### Integration Tests

```bash
npm run test:integration:mls
```

### Mock Data Testing

```bash
npm run test:mock:mls
```

## Performance Optimization

### Caching Strategy

- **Request Caching**: Cache API responses for 5 minutes
- **Search Results**: Cache search queries and filters
- **Property Details**: Cache individual property information
- **Market Data**: Cache market statistics

### Lazy Loading

- **Component Loading**: Load components on demand
- **Image Optimization**: Lazy load property images
- **Data Fetching**: Fetch data when tabs are activated

### Pagination

- **Search Results**: 20 results per page
- **Featured Listings**: 12 properties maximum
- **Recent Listings**: 20 properties maximum
- **Configurable Limits**: Adjustable in configuration

## Security Considerations

### API Key Protection

- **Environment Variables**: Never hardcode API keys
- **Client-Side Exposure**: Keys are prefixed with `NEXT_PUBLIC_`
- **Key Rotation**: Regular key updates recommended
- **Access Logging**: Monitor API usage and access

### Data Validation

- **Input Sanitization**: Clean user inputs
- **Parameter Validation**: Validate search parameters
- **SQL Injection**: Use parameterized queries
- **XSS Prevention**: Sanitize output data

## Troubleshooting

### Common Issues

1. **API Key Invalid**
   - Check environment variables
   - Verify API key is active
   - Confirm provider account status

2. **Rate Limit Exceeded**
   - Reduce request frequency
   - Implement request queuing
   - Check rate limit configuration

3. **Network Timeouts**
   - Check internet connection
   - Verify API endpoint availability
   - Increase timeout values

4. **Data Not Loading**
   - Check browser console for errors
   - Verify API responses
   - Check fallback to mock data

### Debug Mode

Enable debug logging:

```typescript
// In mlsApi.ts
const DEBUG = process.env.NODE_ENV === 'development'

if (DEBUG) {
  console.log('MLS API Request:', { endpoint, options })
}
```

## Support

### Documentation

- **API Reference**: See `app/services/mlsApi.ts`
- **Component Usage**: See `app/components/MLSSearch.tsx`
- **Configuration**: See `app/config/mls.ts`

### Contact

For technical support or questions:
- **Email**: support@reelestate.com
- **Documentation**: https://docs.reelestate.com/mls
- **GitHub Issues**: Report bugs and feature requests

## Future Enhancements

### Planned Features

- **Real-time Updates**: WebSocket connections for live data
- **Advanced Analytics**: Machine learning market predictions
- **Mobile App**: Native iOS and Android applications
- **API Marketplace**: Third-party MLS provider integrations
- **Data Export**: CSV, PDF, and API export options

### Integration Opportunities

- **CRM Systems**: Salesforce, HubSpot, Pipedrive
- **Marketing Tools**: Mailchimp, Constant Contact
- **Analytics Platforms**: Google Analytics, Mixpanel
- **Payment Processors**: Stripe, PayPal
- **Communication Tools**: Slack, Microsoft Teams
