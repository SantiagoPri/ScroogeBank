#!/bin/bash

# Scrooge Bank Database Setup Script
# This script automates the complete database setup process
# Run this script to get the PostgreSQL database up and running with sample data

set -e  # Exit on any error

echo "🏦 Scrooge Bank Database Setup"
echo "=============================="

# Check if Docker is installed and running
if ! command -v docker &> /dev/null; then
    echo "❌ Error: Docker is not installed or not in PATH"
    echo "   Please install Docker Desktop from https://www.docker.com/get-started"
    exit 1
fi

if ! docker info &> /dev/null; then
    echo "❌ Error: Docker is not running"
    echo "   Please start Docker Desktop and try again"
    exit 1
fi

echo "✅ Docker is installed and running"

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    if ! docker compose version &> /dev/null; then
        echo "❌ Error: docker-compose is not available"
        echo "   Please ensure Docker Desktop includes docker-compose or install it separately"
        exit 1
    else
        # Use 'docker compose' instead of 'docker-compose'
        COMPOSE_CMD="docker compose"
    fi
else
    COMPOSE_CMD="docker-compose"
fi

echo "✅ Docker Compose is available"

# Copy .env.example to .env if it doesn't exist
if [ ! -f .env ]; then
    echo "📄 Copying .env.example to .env..."
    cp .env.example .env
    echo "✅ .env file created with default values"
    echo "   You can modify .env file if needed"
else
    echo "✅ .env file already exists"
fi

# Stop any existing containers
echo "🛑 Stopping any existing containers..."
$COMPOSE_CMD down --volumes 2>/dev/null || true

# Start PostgreSQL container
echo "🚀 Starting PostgreSQL database..."
$COMPOSE_CMD up -d postgres

# Wait for database to be ready
echo "⏳ Waiting for database to initialize..."
echo "   This may take 30-60 seconds for first-time setup..."

# Function to check if database is ready
check_db_ready() {
    docker exec scrooge_bank_db pg_isready -U postgres -d scrooge_bank &>/dev/null
}

# Wait up to 60 seconds for database to be ready
TIMEOUT=60
ELAPSED=0
while ! check_db_ready; do
    if [ $ELAPSED -ge $TIMEOUT ]; then
        echo "❌ Error: Database failed to start within $TIMEOUT seconds"
        echo "   Check logs with: $COMPOSE_CMD logs postgres"
        exit 1
    fi
    sleep 2
    ELAPSED=$((ELAPSED + 2))
    echo -n "."
done

echo ""
echo "✅ Database is ready!"

# Verify initialization completed successfully
echo "🔍 Verifying database setup..."

# Check if tables were created
TABLE_COUNT=$(docker exec scrooge_bank_db psql -U postgres -d scrooge_bank -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';" 2>/dev/null | tr -d ' ')

if [ "$TABLE_COUNT" -ge 5 ]; then
    echo "✅ Database tables created successfully ($TABLE_COUNT tables)"
else
    echo "❌ Error: Database tables not created properly"
    echo "   Check logs with: $COMPOSE_CMD logs postgres"
    exit 1
fi

# Check if sample data was inserted
USER_COUNT=$(docker exec scrooge_bank_db psql -U postgres -d scrooge_bank -t -c "SELECT COUNT(*) FROM users;" 2>/dev/null | tr -d ' ')

if [ "$USER_COUNT" -ge 2 ]; then
    echo "✅ Sample data inserted successfully ($USER_COUNT users)"
else
    echo "⚠️  Warning: Sample data may not have been inserted properly"
fi

# Display connection information
echo ""
echo "🎉 Database Setup Complete!"
echo "=========================="
echo ""
echo "Database Connection Details:"
echo "  Host: localhost"
echo "  Port: 5432"
echo "  Database: scrooge_bank"
echo "  Username: postgres" 
echo "  Password: postgres"
echo ""
echo "Development API Keys:"
echo "  Bank Operator: scr_dev_operator123"
echo "  Customer: scr_dev_customer456"
echo ""
echo "Useful Commands:"
echo "  Start database: npm run db:start"
echo "  Stop database:  npm run db:stop"
echo "  View logs:      $COMPOSE_CMD logs postgres"
echo "  Connect to DB:  docker exec -it scrooge_bank_db psql -U postgres -d scrooge_bank"
echo ""
echo "Next Steps:"
echo "  1. Install dependencies: npm install"
echo "  2. Start the API server: npm run start:dev"
echo "  3. Visit Swagger docs: http://localhost:3000/api/docs"
echo ""
echo "Happy Banking! 💰"