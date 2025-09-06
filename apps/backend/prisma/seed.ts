import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clean existing data
  console.log('🧹 Cleaning existing data...');
  await prisma.$executeRaw`TRUNCATE TABLE "users" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "profiles" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "properties" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "posts" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "comments" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "likes" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "follows" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "direct_messages" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "group_chats" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "group_members" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "group_messages" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "notifications" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "video_chat_sessions" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "video_chat_participants" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "property_favorites" CASCADE`;

  // Create users
  console.log('👥 Creating users...');
  const passwordHash = await hash('password123', 12);

  const user1 = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      username: 'johndoe',
      passwordHash,
      firstName: 'John',
      lastName: 'Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Experienced real estate agent specializing in residential properties.',
      phone: '+1-555-0123',
      isVerified: true,
      isActive: true,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'jane.smith@example.com',
      username: 'janesmith',
      passwordHash,
      firstName: 'Jane',
      lastName: 'Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      bio: 'Luxury real estate specialist with 10+ years of experience.',
      phone: '+1-555-0456',
      isVerified: true,
      isActive: true,
    },
  });

  const user3 = await prisma.user.create({
    data: {
      email: 'mike.johnson@example.com',
      username: 'mikejohnson',
      passwordHash,
      firstName: 'Mike',
      lastName: 'Johnson',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      bio: 'Commercial real estate expert focusing on office and retail spaces.',
      phone: '+1-555-0789',
      isVerified: true,
      isActive: true,
    },
  });

  // Create profiles
  console.log('📋 Creating profiles...');
  await prisma.profile.create({
    data: {
      userId: user1.id,
      licenseNumber: 'RE123456',
      company: 'Doe Real Estate',
      experience: 8,
      specializations: ['Residential', 'First-time Buyers', 'Investment Properties'],
      languages: ['English', 'Spanish'],
      certifications: ['Certified Residential Specialist', 'Accredited Buyer Representative'],
      officeAddress: '123 Main St, Downtown, CA 90210',
      officePhone: '+1-555-0001',
      website: 'https://doerealestate.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/johndoe',
        facebook: 'https://facebook.com/johndoe',
        instagram: 'https://instagram.com/johndoe',
      },
    },
  });

  await prisma.profile.create({
    data: {
      userId: user2.id,
      licenseNumber: 'RE789012',
      company: 'Smith Luxury Properties',
      experience: 12,
      specializations: ['Luxury Homes', 'Waterfront Properties', 'International Buyers'],
      languages: ['English', 'French'],
      certifications: ['Luxury Home Specialist', 'International Property Specialist'],
      officeAddress: '456 Luxury Ave, Beverly Hills, CA 90210',
      officePhone: '+1-555-0002',
      website: 'https://smithluxury.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/janesmith',
        instagram: 'https://instagram.com/janesmith',
      },
    },
  });

  await prisma.profile.create({
    data: {
      userId: user3.id,
      licenseNumber: 'RE345678',
      company: 'Johnson Commercial Real Estate',
      experience: 15,
      specializations: ['Office Buildings', 'Retail Spaces', 'Industrial Properties'],
      languages: ['English', 'German'],
      certifications: ['Certified Commercial Investment Member', 'Society of Industrial and Office Realtors'],
      officeAddress: '789 Business Blvd, Financial District, CA 90210',
      officePhone: '+1-555-0003',
      website: 'https://johnsoncommercial.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/mikejohnson',
      },
    },
  });

  // Create properties
  console.log('🏠 Creating properties...');
  const property1 = await prisma.property.create({
    data: {
      title: 'Beautiful 3-Bedroom Family Home',
      description: 'Spacious family home with modern amenities, large backyard, and excellent school district.',
      address: '123 Family Lane, Suburbia, CA 90210',
      city: 'Suburbia',
      state: 'CA',
      zipCode: '90210',
      price: 750000,
      bedrooms: 3,
      bathrooms: 2.5,
      squareFeet: 2200,
      lotSize: 8000,
      yearBuilt: 2010,
      propertyType: 'SINGLE_FAMILY',
      listingType: 'SALE',
      status: 'ACTIVE',
      features: ['Hardwood Floors', 'Granite Countertops', 'Stainless Steel Appliances', 'Fireplace'],
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
      ],
      agentId: user1.id,
      mlsNumber: 'MLS123456',
      latitude: 34.0522,
      longitude: -118.2437,
    },
  });

  const property2 = await prisma.property.create({
    data: {
      title: 'Luxury Waterfront Condo',
      description: 'Exclusive waterfront condo with stunning ocean views, private balcony, and resort-style amenities.',
      address: '456 Ocean Drive, Beach City, CA 90210',
      city: 'Beach City',
      state: 'CA',
      zipCode: '90210',
      price: 1200000,
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 1800,
      lotSize: 0,
      yearBuilt: 2018,
      propertyType: 'CONDO',
      listingType: 'SALE',
      status: 'ACTIVE',
      features: ['Ocean View', 'Private Balcony', 'Pool', 'Gym', 'Concierge'],
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      ],
      agentId: user2.id,
      mlsNumber: 'MLS789012',
      latitude: 34.0522,
      longitude: -118.2437,
    },
  });

  const property3 = await prisma.property.create({
    data: {
      title: 'Modern Office Building',
      description: 'Class A office building in prime business district with flexible floor plans and modern amenities.',
      address: '789 Business Blvd, Financial District, CA 90210',
      city: 'Financial District',
      state: 'CA',
      zipCode: '90210',
      price: 2500000,
      bedrooms: 0,
      bathrooms: 0,
      squareFeet: 15000,
      lotSize: 25000,
      yearBuilt: 2020,
      propertyType: 'COMMERCIAL',
      listingType: 'SALE',
      status: 'ACTIVE',
      features: ['Modern HVAC', 'Security System', 'Parking Garage', 'Conference Rooms'],
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      ],
      agentId: user3.id,
      mlsNumber: 'MLS345678',
      latitude: 34.0522,
      longitude: -118.2437,
    },
  });

  // Create posts
  console.log('📝 Creating posts...');
  const post1 = await prisma.post.create({
    data: {
      content: 'Just listed this beautiful family home! Perfect for growing families with excellent schools nearby. DM me for a private showing! 🏠✨',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
      ],
      authorId: user1.id,
      propertyId: property1.id,
      tags: ['New Listing', 'Family Home', 'Great Schools'],
    },
  });

  const post2 = await prisma.post.create({
    data: {
      content: 'Luxury waterfront living at its finest! This exclusive condo offers the perfect blend of comfort and sophistication. Contact me for details! 🌊��️',
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
      ],
      authorId: user2.id,
      propertyId: property2.id,
      tags: ['Luxury', 'Waterfront', 'Exclusive'],
    },
  });

  const post3 = await prisma.post.create({
    data: {
      content: 'Market insights: Commercial real estate is showing strong growth in Q4. Great time for investors to consider office and retail opportunities! 📊💼',
      authorId: user3.id,
      tags: ['Market Update', 'Commercial Real Estate', 'Investment'],
    },
  });

  // Create comments
  console.log('💬 Creating comments...');
  await prisma.comment.create({
    data: {
      content: 'Beautiful home! What\'s the school district rating?',
      authorId: user2.id,
      postId: post1.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: 'Thanks! It\'s in the top-rated district with 9/10 rating.',
      authorId: user1.id,
      postId: post1.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: 'Stunning views! Is parking included?',
      authorId: user3.id,
      postId: post2.id,
    },
  });

  // Create likes
  console.log('❤️ Creating likes...');
  await prisma.like.create({
    data: {
      userId: user2.id,
      postId: post1.id,
    },
  });

  await prisma.like.create({
    data: {
      userId: user3.id,
      postId: post1.id,
    },
  });

  await prisma.like.create({
    data: {
      userId: user1.id,
      postId: post2.id,
    },
  });

  // Create follows
  console.log('👥 Creating follows...');
  await prisma.follow.create({
    data: {
      followerId: user2.id,
      followingId: user1.id,
    },
  });

  await prisma.follow.create({
    data: {
      followerId: user3.id,
      followingId: user1.id,
    },
  });

  await prisma.follow.create({
    data: {
      followerId: user1.id,
      followingId: user2.id,
    },
  });

  // Create group chat
  console.log('💬 Creating group chat...');
  const groupChat = await prisma.groupChat.create({
    data: {
      name: 'Real Estate Professionals',
      description: 'Network of real estate agents and professionals',
      creatorId: user1.id,
      isPrivate: false,
      maxMembers: 100,
    },
  });

  await prisma.groupMember.create({
    data: {
      groupId: groupChat.id,
      userId: user1.id,
      role: 'ADMIN',
    },
  });

  await prisma.groupMember.create({
    data: {
      groupId: groupChat.id,
      userId: user2.id,
      role: 'MEMBER',
    },
  });

  await prisma.groupMember.create({
    data: {
      groupId: groupChat.id,
      userId: user3.id,
      role: 'MEMBER',
    },
  });

  // Create group message
  await prisma.groupMessage.create({
    data: {
      content: 'Welcome everyone to our professional network! Let\'s share insights and opportunities.',
      authorId: user1.id,
      groupId: groupChat.id,
    },
  });

  // Create notifications
  console.log('🔔 Creating notifications...');
  await prisma.notification.create({
    data: {
      userId: user1.id,
      type: 'NEW_FOLLOWER',
      title: 'New Follower',
      message: 'Jane Smith started following you',
      data: { followerId: user2.id, followerName: 'Jane Smith' },
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      userId: user1.id,
      type: 'NEW_LIKE',
      title: 'New Like',
      message: 'Mike Johnson liked your post',
      data: { postId: post1.id, likerId: user3.id, likerName: 'Mike Johnson' },
      isRead: false,
    },
  });

  // Create property favorites
  console.log('⭐ Creating property favorites...');
  await prisma.propertyFavorite.create({
    data: {
      userId: user2.id,
      propertyId: property1.id,
    },
  });

  await prisma.propertyFavorite.create({
    data: {
      userId: user3.id,
      propertyId: property2.id,
    },
  });

  console.log('✅ Database seeding completed successfully!');
  console.log(`📊 Created:`);
  console.log(`   - ${3} users`);
  console.log(`   - ${3} profiles`);
  console.log(`   - ${3} properties`);
  console.log(`   - ${3} posts`);
  console.log(`   - ${3} comments`);
  console.log(`   - ${3} likes`);
  console.log(`   - ${3} follows`);
  console.log(`   - ${1} group chat with ${3} members`);
  console.log(`   - ${1} group message`);
  console.log(`   - ${2} notifications`);
  console.log(`   - ${2} property favorites`);
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
