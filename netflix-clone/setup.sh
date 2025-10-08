#!/bin/bash

# Netflix Clone Setup Script
echo "🎬 Netflix Clone Setup"
echo "====================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_info() {
    echo -e "${BLUE}[SETUP]${NC} $1"
}

# Check Node.js installation
check_node() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        print_status "Node.js is installed: $NODE_VERSION"
    else
        print_error "Node.js is not installed!"
        echo "Please install Node.js from https://nodejs.org/"
        exit 1
    fi
}

# Check MongoDB installation
check_mongodb() {
    if command -v mongod &> /dev/null; then
        print_status "MongoDB is installed locally"
    else
        print_warning "MongoDB is not installed locally"
        echo "You can either:"
        echo "  1. Install MongoDB locally: https://docs.mongodb.com/manual/installation/"
        echo "  2. Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas"
    fi
}

# Install dependencies
install_deps() {
    print_info "Installing project dependencies..."
    
    # Install root dependencies
    npm install
    
    # Install backend dependencies
    print_info "Installing backend dependencies..."
    cd backend && npm install && cd ..
    
    # Install frontend dependencies  
    print_info "Installing frontend dependencies..."
    cd frontend && npm install && cd ..
    
    print_status "All dependencies installed successfully!"
}

# Setup environment files
setup_env() {
    print_info "Setting up environment configuration..."
    
    if [ ! -f "backend/.env" ]; then
        cp backend/.env.example backend/.env
        print_status "Created backend/.env file"
        print_warning "Please edit backend/.env and add your TMDB API key and MongoDB URI"
    else
        print_warning "backend/.env already exists"
    fi
}

# Display setup instructions
show_instructions() {
    echo ""
    echo "🎯 Setup Complete! Next Steps:"
    echo "=============================="
    echo ""
    echo "1. 🔑 Get TMDB API Key:"
    echo "   • Go to https://www.themoviedb.org/"
    echo "   • Create an account and get an API key"
    echo "   • Add it to backend/.env file"
    echo ""
    echo "2. 🗄️  Setup Database:"
    echo "   • For local MongoDB: Make sure MongoDB is running"
    echo "   • For MongoDB Atlas: Get connection string and add to backend/.env"
    echo ""
    echo "3. 🚀 Start the Application:"
    echo "   • Backend: cd backend && npm run dev"
    echo "   • Frontend: cd frontend && npm start"
    echo "   • Or use: npm run dev (runs both simultaneously)"
    echo ""
    echo "4. 🌐 Access the Application:"
    echo "   • Frontend: http://localhost:3000"
    echo "   • Backend API: http://localhost:5000"
    echo ""
    echo "5. 🚀 Deploy (when ready):"
    echo "   • Run: ./deploy.sh"
    echo ""
    echo "📚 Documentation:"
    echo "   • README.md contains detailed instructions"
    echo "   • Check backend/.env.example for all configuration options"
    echo ""
}

# Main setup function
main() {
    print_info "Starting Netflix Clone setup..."
    
    check_node
    check_mongodb
    install_deps
    setup_env
    show_instructions
    
    print_status "🎉 Setup completed successfully!"
    echo ""
    echo "Happy coding! 🚀"
}

# Run main function
main
