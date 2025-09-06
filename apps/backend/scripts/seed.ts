#!/usr/bin/env ts-node

import { PrismaClient } from '@prisma/client';
import { validateEnv } from '../src/config/env.validation';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function seedDatabase() {
  try {
    console.log('🔍 Validating environment variables...');
    const env = validateEnv();
    console.log('✅ Environment validation passed');

    console.log('🔍 Checking database connection...');
    await prisma.$connect();
    console.log('✅ Database connection successful');

    console.log('🌱 Starting database seeding...');

    // Seed admin user
    console.log('👤 Creating admin user...');
    const adminPassword = await hash('admin123!', env.BCRYPT_ROUNDS);
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@reelestate.com' },
      update: {},
      create: {
        email: 'admin@reelestate.com',
        password: adminPassword,
        firstName: 'Admin',
        lastName: 'User',
        isActive: true,
        isVerified: true,
        role: 'ADMIN',
        profile: {
          create: {
            bio: 'System Administrator',
            avatar: null,
            phone: '+1-555-0123',
            website: 'https://reelestate.com',
            location: 'San Francisco, CA',
            specialties: ['System Administration', 'Platform Management'],
            languages: ['English'],
            socialMedia: {
              linkedin: 'https://linkedin.com/in/admin',
              twitter: 'https://twitter.com/admin',
              instagram: 'https://instagram.com/admin'
            }
          }
        }
      }
    });
    console.log('✅ Admin user created:', adminUser.email);

    // Seed sample real estate agent
    console.log('🏠 Creating sample real estate agent...');
    const agentPassword = await hash('agent123!', env.BCRYPT_ROUNDS);
    const agentUser = await prisma.user.upsert({
      where: { email: 'agent@reelestate.com' },
      update: {},
      create: {
        email: 'agent@reelestate.com',
        password: agentPassword,
        firstName: 'Sarah',
        lastName: 'Johnson',
        isActive: true,
        isVerified: true,
        role: 'AGENT',
        profile: {
          create: {
            bio: 'Experienced real estate agent specializing in luxury properties',
            avatar: null,
            phone: '+1-555-0456',
            website: 'https://sarahjohnson.reelestate.com',
            location: 'Beverly Hills, CA',
            specialties: ['Luxury Properties', 'First-Time Buyers', 'Investment Properties'],
            languages: ['English', 'Spanish'],
            socialMedia: {
              linkedin: 'https://linkedin.com/in/sarahjohnson',
              twitter: 'https://twitter.com/sarahjohnson',
              instagram: 'https://instagram.com/sarahjohnson'
            }
          }
        }
      }
    });
    console.log('✅ Sample agent created:', agentUser.email);

    // Seed sample properties
    console.log('🏘️ Creating sample properties...');
    const properties = [
      {
        title: 'Luxury Modern Villa',
        description: 'Stunning modern villa with panoramic ocean views',
        price: 2500000,
        bedrooms: 5,
        bathrooms: 4,
        squareFeet: 3500,
        lotSize: 0.5,
        propertyType: 'HOUSE',
        status: 'FOR_SALE',
        address: '123 Ocean Drive',
        city: 'Malibu',
        state: 'CA',
        zipCode: '90265',
        country: 'US',
        latitude: 34.0259,
        longitude: -118.7798,
        yearBuilt: 2020,
        features: ['Ocean View', 'Pool', 'Garage', 'Garden'],
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
        ]
      },
      {
        title: 'Downtown Penthouse',
        description: 'Elegant penthouse in the heart of downtown',
        price: 1800000,
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 2200,
        lotSize: 0.1,
        propertyType: 'CONDO',
        status: 'FOR_SALE',
        address: '456 City Center Blvd',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90013',
        country: 'US',
        latitude: 34.0522,
        longitude: -118.2437,
        yearBuilt: 2018,
        features: ['City View', 'Rooftop Access', 'Concierge', 'Gym'],
        images: [
          'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'
        ]
      }
    ];

    for (const propertyData of properties) {
      const property = await prisma.property.upsert({
        where: { 
          address_city_state: {
            address: propertyData.address,
            city: propertyData.city,
            state: propertyData.state
          }
        },
        update: {},
        create: {
          ...propertyData,
          agentId: agentUser.id,
          mlsNumber: `MLS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          images: propertyData.images
        }
      });
      console.log('✅ Property created:', property.title);
    }

    // Seed ad pricing data
    console.log('💰 Creating ad pricing data...');
    const adPlacements = [
      'HOMEPAGE_HERO',
      'HOMEPAGE_SIDEBAR', 
      'HOMEPAGE_FEED',
      'HOMEPAGE_BOTTOM',
      'PROPERTY_DETAIL',
      'PROPERTY_SEARCH',
      'AGENT_PROFILE',
      'AGENT_LISTING',
      'NEWS_ARTICLE',
      'MOBILE_BANNER',
      'MOBILE_INTERSTITIAL',
      'VIDEO_PRE_ROLL',
      'VIDEO_MID_ROLL',
      'EMAIL_HEADER',
      'EMAIL_FOOTER'
    ];

    const adTypes = ['BANNER', 'NATIVE', 'VIDEO', 'POPUP', 'INTERSTITIAL', 'FLOATING'];

    for (const placement of adPlacements) {
      for (const type of adTypes) {
        await prisma.adPricing.upsert({
          where: {
            placement_type: {
              placement: placement as any,
              type: type as any
            }
          },
          update: {},
          create: {
            placement: placement as any,
            type: type as any,
            basePrice: Math.random() * 100 + 10, // $10-$110
            cpmPrice: Math.random() * 50 + 5,   // $5-$55
            cpcPrice: Math.random() * 10 + 1,   // $1-$11
            cpaPrice: Math.random() * 100 + 20, // $20-$120
            dailyPrice: Math.random() * 500 + 50, // $50-$550
            demandMultiplier: 1.0,
            seasonMultiplier: 1.0,
            qualityMultiplier: 1.0
          }
        });
      }
    }
    console.log('✅ Ad pricing data created');

    // Seed sample news articles
    console.log('📰 Creating sample news articles...');
    const newsArticles = [
      {
        title: 'Real Estate Market Trends 2024',
        content: 'The real estate market continues to show strong growth with increasing demand for sustainable homes...',
        author: 'Market Analyst',
        source: 'Real Estate Weekly',
        publishedAt: new Date(),
        category: 'MARKET_TRENDS',
        tags: ['market', 'trends', '2024'],
        imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'
      },
      {
        title: 'First-Time Home Buyer Guide',
        content: 'Complete guide for first-time home buyers covering everything from pre-approval to closing...',
        author: 'Home Buying Expert',
        source: 'Property Guide',
        publishedAt: new Date(),
        category: 'HOME_BUYING',
        tags: ['first-time', 'buyers', 'guide'],
        imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'
      }
    ];

    for (const articleData of newsArticles) {
      const article = await prisma.newsArticle.upsert({
        where: { title: articleData.title },
        update: {},
        create: articleData
      });
      console.log('✅ News article created:', article.title);
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Summary:');
    console.log('- Admin user: admin@reelestate.com (password: admin123!)');
    console.log('- Sample agent: agent@reelestate.com (password: agent123!)');
    console.log('- 2 sample properties created');
    console.log('- Ad pricing data for all placements and types');
    console.log('- 2 sample news articles');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run seeding if this script is executed directly
if (require.main === module) {
  seedDatabase();
}

export { seedDatabase };
