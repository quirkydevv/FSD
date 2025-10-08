#!/bin/bash

# Netflix Clone Deployment Script
echo "🚀 Starting Netflix Clone deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking requirements..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js first."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    if ! command -v firebase &> /dev/null; then
        print_warning "Firebase CLI is not installed. Installing..."
        npm install -g firebase-tools
    fi
    
    print_status "All requirements satisfied ✅"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Install root dependencies
    npm install
    
    # Install backend dependencies
    print_status "Installing backend dependencies..."
    cd backend
    npm install
    cd ..
    
    # Install frontend dependencies
    print_status "Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
    
    print_status "Dependencies installed ✅"
}

# Build the frontend
build_frontend() {
    print_status "Building frontend for production..."
    cd frontend
    npm run build
    cd ..
    print_status "Frontend build completed ✅"
}

# Deploy to Firebase
deploy_firebase() {
    print_status "Deploying to Firebase..."
    
    # Check if user is logged in to Firebase
    if ! firebase projects:list &> /dev/null; then
        print_warning "Not logged in to Firebase. Please log in..."
        firebase login
    fi
    
    # Initialize Firebase if not already done
    if [ ! -f "firebase.json" ]; then
        print_status "Initializing Firebase..."
        firebase init hosting
    fi
    
    # Deploy to Firebase
    firebase deploy
    
    print_status "Firebase deployment completed ✅"
}

# Create GitHub repository
create_github_repo() {
    print_status "Setting up Git repository..."
    
    # Initialize git if not already done
    if [ ! -d ".git" ]; then
        git init
        git add .
        git commit -m "Initial commit: Netflix Clone"
    fi
    
    print_status "Git repository ready ✅"
    print_warning "Don't forget to:"
    echo "  1. Create a repository on GitHub"
    echo "  2. Add your GitHub repository as remote:"
    echo "     git remote add origin https://github.com/yourusername/netflix-clone.git"
    echo "  3. Push your code:"
    echo "     git push -u origin main"
}

# Main deployment function
main() {
    echo "🎬 Netflix Clone Deployment Script"
    echo "=================================="
    
    check_requirements
    install_dependencies
    build_frontend
    
    # Ask user what they want to deploy
    echo ""
    echo "What would you like to do?"
    echo "1) Deploy to Firebase only"
    echo "2) Setup Git repository only"
    echo "3) Both Firebase deployment and Git setup"
    echo "4) Exit"
    
    read -p "Enter your choice (1-4): " choice
    
    case $choice in
        1)
            deploy_firebase
            ;;
        2)
            create_github_repo
            ;;
        3)
            deploy_firebase
            create_github_repo
            ;;
        4)
            print_status "Exiting..."
            exit 0
            ;;
        *)
            print_error "Invalid choice. Exiting..."
            exit 1
            ;;
    esac
    
    echo ""
    print_status "🎉 Deployment process completed!"
    echo ""
    echo "📝 Next steps:"
    echo "  • Set up your TMDB API key in the backend .env file"
    echo "  • Configure your MongoDB connection"
    echo "  • Deploy your backend to a service like Heroku, Vercel, or Railway"
    echo "  • Update the frontend API base URL to point to your deployed backend"
    echo ""
    echo "🔗 Useful links:"
    echo "  • TMDB API: https://www.themoviedb.org/settings/api"
    echo "  • MongoDB Atlas: https://www.mongodb.com/cloud/atlas"
    echo "  • Firebase Console: https://console.firebase.google.com/"
}

# Run the main function
main
