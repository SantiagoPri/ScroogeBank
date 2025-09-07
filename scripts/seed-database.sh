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
echo "Initial state ready for testing:"
echo "  - Bank Operator API Key: scr_op_789xyz456abc123def890ghi567jkl234"
echo "  - Customer API Key: scr_cust_412edab1365d3afc406100fab1fcc731"
echo "  - Bank Total: $250,000 available"
echo "  - Clean state: No existing accounts, customers can create via API"