#!/usr/bin/env ts-node

import { PrismaClient } from '@prisma/client';
import { execSync } from 'child_process';
import { validateEnv } from '../src/config/env.validation';

const prisma = new PrismaClient();

async function runMigrations() {
  try {
    console.log('🔍 Validating environment variables...');
    const env = validateEnv();
    console.log('✅ Environment validation passed');

    console.log('🔍 Checking database connection...');
    await prisma.$connect();
    console.log('✅ Database connection successful');

    console.log('📊 Checking migration status...');
    const migrationStatus = execSync('npx prisma migrate status', { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    console.log('Migration status:', migrationStatus);

    if (env.NODE_ENV === 'production') {
      console.log('🚀 Running production migrations...');
      execSync('npx prisma migrate deploy', { stdio: 'inherit' });
      console.log('✅ Production migrations completed');
    } else {
      console.log('🔄 Running development migrations...');
      execSync('npx prisma migrate dev', { stdio: 'inherit' });
      console.log('✅ Development migrations completed');
    }

    console.log('🔍 Verifying migration status...');
    const finalStatus = execSync('npx prisma migrate status', { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    console.log('Final migration status:', finalStatus);

    console.log('✅ All migrations completed successfully');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run migrations if this script is executed directly
if (require.main === module) {
  runMigrations();
}

export { runMigrations };
