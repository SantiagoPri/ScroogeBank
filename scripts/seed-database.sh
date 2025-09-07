#!/bin/bash

# Scrooge Bank Database Seeding Script
# Run this script to populate the database with sample data for development and testing

set -e

echo "🌱 Seeding Scrooge Bank database with sample data..."

# Check if PostgreSQL container is running
if ! docker ps | grep -q "scrooge_bank_db"; then
    echo "❌ Error: PostgreSQL container 'scrooge_bank_db' is not running"
    echo "Please start it first with: docker-compose up -d"
    exit 1
fi

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 2

# Run the seed script
echo "📊 Inserting sample data..."
docker exec -i scrooge_bank_db psql -U postgres -d scrooge_bank < database/seed.sql

echo "✅ Database seeding completed successfully!"
echo ""
echo "Sample data available:"
echo "  - Bank Operator API Key: scr_dev_operator123"
echo "  - Customer API Key: scr_dev_customer456"
echo "  - Customer Account Balance: $1,200.00" 
echo "  - Sample Loan: $5,000 original, $3,750 remaining"
echo "  - Bank Total: $250,000 available"