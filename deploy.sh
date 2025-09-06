#!/bin/bash

# =============================================================================
# REEL ESTATE PRODUCTION DEPLOYMENT SCRIPT
# =============================================================================

set -e  # Exit on any error

echo "🚀 Starting Reel Estate Production Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed. Docker deployment will be skipped."
    fi
    
    print_success "Dependencies check completed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing backend dependencies..."
    cd apps/backend
    npm install
    cd ../..
    
    print_status "Installing frontend dependencies..."
    cd apps/web
    npm install
    cd ../..
    
    print_success "Dependencies installed successfully"
}

# Generate Prisma client
generate_prisma() {
    print_status "Generating Prisma client..."
    cd apps/backend
    npx prisma generate
    cd ../..
    print_success "Prisma client generated"
}

# Run database migrations
run_migrations() {
    print_status "Running database migrations..."
    cd apps/backend
    
    # Check if database is accessible
    if ! npx prisma migrate status &> /dev/null; then
        print_warning "Database not accessible. Skipping migrations."
        print_warning "Please ensure your database is running and DATABASE_URL is correct."
        cd ../..
        return
    fi
    
    # Run migrations
    npx prisma migrate deploy
    cd ../..
    print_success "Database migrations completed"
}

# Seed database
seed_database() {
    print_status "Seeding database..."
    cd apps/backend
    
    # Check if we should seed
    if [ "$SEED_DATABASE" = "true" ]; then
        npm run db:seed:prod
        print_success "Database seeded"
    else
        print_warning "Skipping database seeding. Set SEED_DATABASE=true to enable."
    fi
    
    cd ../..
}

# Build applications
build_applications() {
    print_status "Building backend application..."
    cd apps/backend
    npm run build:prod
    cd ../..
    
    print_status "Building frontend application..."
    cd apps/web
    npm run build
    cd ../..
    
    print_success "Applications built successfully"
}

# Run tests
run_tests() {
    if [ "$SKIP_TESTS" = "true" ]; then
        print_warning "Skipping tests as requested"
        return
    fi
    
    print_status "Running tests..."
    cd apps/backend
    
    # Run unit tests
    npm run test
    
    # Run type checking
    npm run typecheck
    
    # Run linting
    npm run lint:check
    
    cd ../..
    print_success "Tests completed successfully"
}

# Start application
start_application() {
    print_status "Starting application..."
    cd apps/backend
    
    if [ "$USE_PM2" = "true" ]; then
        # Install PM2 if not present
        if ! command -v pm2 &> /dev/null; then
            print_status "Installing PM2..."
            npm install -g pm2
        fi
        
        # Start with PM2
        pm2 start dist/main.js --name real-estate-backend
        pm2 save
        print_success "Application started with PM2"
    else
        # Start directly
        print_status "Starting application directly..."
        print_warning "Use Ctrl+C to stop the application"
        npm run start:prod
    fi
    
    cd ../..
}

# Health check
health_check() {
    print_status "Performing health check..."
    
    # Wait for application to start
    sleep 5
    
    # Check health endpoint
    if curl -f http://localhost:3001/healthz &> /dev/null; then
        print_success "Health check passed"
    else
        print_error "Health check failed. Application may not be running properly."
        exit 1
    fi
}

# Docker deployment
docker_deploy() {
    if ! command -v docker &> /dev/null; then
        print_warning "Docker not available. Skipping Docker deployment."
        return
    fi
    
    print_status "Building Docker image..."
    cd apps/backend
    docker build -f Dockerfile.prod -t real-estate-backend:prod .
    cd ../..
    
    print_status "Starting Docker container..."
    docker run -d \
        --name real-estate-backend \
        -p 3001:3001 \
        --env-file apps/backend/.env \
        real-estate-backend:prod
    
    print_success "Docker deployment completed"
}

# Main deployment function
main() {
    echo "🎯 Reel Estate Production Deployment"
    echo "=================================="
    
    # Parse command line arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-tests)
                SKIP_TESTS=true
                shift
                ;;
            --seed-database)
                SEED_DATABASE=true
                shift
                ;;
            --use-pm2)
                USE_PM2=true
                shift
                ;;
            --docker)
                DOCKER_DEPLOY=true
                shift
                ;;
            --help)
                echo "Usage: $0 [OPTIONS]"
                echo "Options:"
                echo "  --skip-tests      Skip running tests"
                echo "  --seed-database   Seed the database with initial data"
                echo "  --use-pm2         Use PM2 for process management"
                echo "  --docker          Deploy using Docker"
                echo "  --help            Show this help message"
                exit 0
                ;;
            *)
                print_error "Unknown option: $1"
                exit 1
                ;;
        esac
    done
    
    # Run deployment steps
    check_dependencies
    install_dependencies
    generate_prisma
    run_migrations
    seed_database
    run_tests
    build_applications
    
    if [ "$DOCKER_DEPLOY" = "true" ]; then
        docker_deploy
    else
        start_application
        health_check
    fi
    
    echo ""
    print_success "🎉 Deployment completed successfully!"
    echo ""
    echo "📋 Next Steps:"
    echo "1. Configure your production environment variables"
    echo "2. Set up your database and Redis instances"
    echo "3. Configure Stripe live mode keys"
    echo "4. Set up monitoring and logging"
    echo "5. Configure your domain and SSL certificates"
    echo ""
    echo "🔗 Application URLs:"
    echo "- Backend API: http://localhost:3001"
    echo "- Health Check: http://localhost:3001/healthz"
    echo "- API Documentation: http://localhost:3001/api"
    echo ""
    echo "📚 Documentation:"
    echo "- Release Checklist: ./RELEASE_CHECKLIST.md"
    echo "- Production Guide: ./PRODUCTION_DEPLOYMENT_GUIDE.md"
    echo "- Advertising System: ./ADVERTISING_SYSTEM_GUIDE.md"
    echo "- Admin System: ./ADMIN_SYSTEM_GUIDE.md"
}

# Run main function
main "$@"
