#!/bin/bash

# Real Estate Social Platform Backend Setup Script
# This script sets up the complete backend infrastructure

set -e

echo "🚀 Setting up Real Estate Social Platform Backend..."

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

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node --version)"
        exit 1
    fi
    
    print_success "Node.js $(node --version) is installed"
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    print_success "npm $(npm --version) is installed"
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed. Some features may not work."
    else
        print_success "Docker $(docker --version) is installed"
    fi
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_warning "Docker Compose is not installed. Some features may not work."
    else
        print_success "Docker Compose $(docker-compose --version) is installed"
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    if [ -f "package-lock.json" ]; then
        npm ci
    else
        npm install
    fi
    
    print_success "Dependencies installed successfully"
}

# Setup environment
setup_environment() {
    print_status "Setting up environment..."
    
    if [ ! -f ".env" ]; then
        if [ -f "env.example" ]; then
            cp env.example .env
            print_warning "Environment file created from template. Please edit .env with your configuration."
        else
            print_error "No environment template found. Please create .env file manually."
            exit 1
        fi
    else
        print_success "Environment file already exists"
    fi
}

# Start infrastructure
start_infrastructure() {
    print_status "Starting infrastructure services..."
    
    if command -v docker-compose &> /dev/null; then
        cd docker
        docker-compose up -d
        
        # Wait for services to be ready
        print_status "Waiting for services to be ready..."
        sleep 30
        
        # Check service health
        if docker-compose ps | grep -q "healthy"; then
            print_success "Infrastructure services started successfully"
        else
            print_warning "Some services may not be fully ready. Check with 'docker-compose ps'"
        fi
        
        cd ..
    else
        print_warning "Docker Compose not available. Please start services manually."
    fi
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Generate Prisma client
    print_status "Generating Prisma client..."
    npx prisma generate
    
    # Push database schema
    print_status "Pushing database schema..."
    npx prisma db push
    
    # Run migrations if they exist
    if [ -d "prisma/migrations" ] && [ "$(ls -A prisma/migrations)" ]; then
        print_status "Running database migrations..."
        npx prisma migrate deploy
    fi
    
    # Seed database if seed script exists
    if [ -f "prisma/seed.ts" ]; then
        print_status "Seeding database..."
        npx ts-node prisma/seed.ts
    fi
    
    print_success "Database setup completed"
}

# Build application
build_application() {
    print_status "Building application..."
    
    npm run build
    
    print_success "Application built successfully"
}

# Display next steps
show_next_steps() {
    echo ""
    echo "🎉 Backend setup completed successfully!"
    echo ""
    echo "📋 Next steps:"
    echo "1. Edit .env file with your configuration"
    echo "2. Start the development server: npm run start:dev"
    echo "3. Access API documentation: http://localhost:3001/api/v1/docs"
    echo "4. Check infrastructure status: npm run docker:logs"
    echo ""
    echo "🔧 Useful commands:"
    echo "  npm run start:dev          - Start development server"
    echo "  npm run docker:up          - Start infrastructure"
    echo "  npm run docker:down        - Stop infrastructure"
    echo "  npm run db:studio          - Open Prisma Studio"
    echo "  npm run test               - Run tests"
    echo "  npm run build              - Build for production"
    echo ""
    echo "📚 Documentation: README.md"
    echo "🐛 Issues: Check the logs or create an issue"
}

# Main setup function
main() {
    echo "🏠 Real Estate Social Platform Backend Setup"
    echo "============================================="
    echo ""
    
    check_prerequisites
    install_dependencies
    setup_environment
    start_infrastructure
    setup_database
    build_application
    show_next_steps
}

# Run main function
main "$@"
