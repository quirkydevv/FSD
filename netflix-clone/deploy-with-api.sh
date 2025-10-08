#!/bin/bash

echo "🎬 Netflix Clone - Deploy with TMDB API"
echo "======================================"

# Check if both API keys are provided
if [ -z "$1" ] || [ -z "$2" ]; then
    echo "❌ Error: Both TMDB API keys are required"
    echo ""
    echo "Usage: ./deploy-with-api.sh API_KEY_V3 API_TOKEN_V4"
    echo ""
    echo "Example:"
    echo "./deploy-with-api.sh 1234567890abcdef1234567890abcdef eyJhbGciOiJIUzI1NiJ9..."
    echo ""
    echo "To get your API keys:"
    echo "1. Go to https://www.themoviedb.org/settings/api"
    echo "2. Create an API key (choose Developer)"
    echo "3. You'll get both:"
    echo "   - API Key (v3 auth): 32 character hex string"
    echo "   - API Read Access Token (v4 auth): JWT token starting with 'eyJ'"
    echo "4. Run: ./deploy-with-api.sh YOUR_V3_KEY YOUR_V4_TOKEN"
    exit 1
fi

API_KEY_V3="$1"
API_TOKEN_V4="$2"

echo "🔑 Setting up TMDB API keys..."

# Create .env file in frontend directory
cat > frontend/.env << EOF
REACT_APP_TMDB_API_KEY_V3=$API_KEY_V3
REACT_APP_TMDB_API_TOKEN_V4=$API_TOKEN_V4
EOF

echo "✅ API key configured"

echo "🏗️  Building production version..."
cd frontend
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed"

echo "🚀 Deploying to Firebase..."
cd ..
firebase deploy --only hosting

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Deployment successful!"
    echo "🌐 Your Netflix Clone with real TMDB data is live at:"
    echo "   https://movieapp-xdev-2024.web.app"
    echo ""
    echo "🎬 Features:"
    echo "   ✅ Real trending movies and TV shows"
    echo "   ✅ Live top-rated content"
    echo "   ✅ Netflix originals"
    echo "   ✅ Genre-based categories"
    echo "   ✅ High-quality movie posters"
    echo ""
else
    echo "❌ Deployment failed"
    exit 1
fi
