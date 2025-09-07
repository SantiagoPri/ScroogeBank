-- Scrooge Bank Essential Seed Data
-- This script creates the minimal required initial state for the banking system
-- Must be run after database initialization

-- Ensure we're working with the scrooge_bank database
\c scrooge_bank;

-- Clear existing data to ensure clean state
DELETE FROM transactions;
DELETE FROM loans; 
DELETE FROM accounts;
DELETE FROM users;
DELETE FROM bank_state;

-- Initialize bank with $250,000 available money
INSERT INTO bank_state (id, total_money) 
VALUES (1, 250000.00);

-- Create essential test users
INSERT INTO users (id, email, name, role, api_key, created_at) VALUES 
    (
        '123e4567-e89b-12d3-a456-426614174000',
        'operator@scroogebank.com',
        'Bank Operator',
        'bank_operator',
        'scr_op_789xyz456abc123def890ghi567jkl234',
        CURRENT_TIMESTAMP
    ),
    (
        '552c5eff-a545-4bd1-aa43-2191a0be18b7',
        'customer@test.com',
        'Test Customer',
        'customer',
        'scr_cust_412edab1365d3afc406100fab1fcc731',
        CURRENT_TIMESTAMP
    );

-- Display seeded data for verification
SELECT 'SEED COMPLETE - INITIAL STATE READY' as status;
SELECT 
    'Bank Operator API Key: scr_op_789xyz456abc123def890ghi567jkl234' as operator_key,
    'Customer API Key: scr_cust_412edab1365d3afc406100fab1fcc731' as customer_key,
    'Bank Total: $250,000.00' as bank_total,
    'Ready for testing - customers can create accounts via API' as next_step;