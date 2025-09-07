-- Scrooge Bank Database Initialization Script
-- This script creates the database schema for our banking system

\c scrooge_bank;

-- Enable UUID extension for generating unique identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('customer', 'bank_operator')),
    api_key VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ACCOUNTS Table  
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    balance DECIMAL(10,2) NOT NULL DEFAULT 0.00 CHECK (balance >= 0),
    is_locked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- we should check this out for soft delete
    CONSTRAINT unique_user_account UNIQUE (user_id)
);

-- LOANS Table
CREATE TABLE loans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    remaining_balance DECIMAL(10,2) NOT NULL CHECK (remaining_balance >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TRANSACTIONS Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('deposit', 'withdrawal')),
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    description TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- BANK_STATE Table (Singleton)
-- Uses integer primary key with value 1 to enforce singleton pattern
CREATE TABLE bank_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    total_money DECIMAL(10,2) NOT NULL CHECK (total_money >= 0),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Performance Indexes

-- Index for finding accounts by user (used in most account operations)
CREATE INDEX idx_accounts_user_id ON accounts(user_id);

-- Index for finding loans by user (used in loan operations)
CREATE INDEX idx_loans_user_id ON loans(user_id);

-- Index for transaction history queries (most recent first)
CREATE INDEX idx_transactions_account_timestamp ON transactions(account_id, timestamp DESC);

-- Index for authentication lookups by API key
CREATE INDEX idx_users_api_key ON users(api_key);

-- Index for user lookups by email
CREATE INDEX idx_users_email ON users(email);


-- Comments for better documentation
-- COMMENT ON TABLE users IS 'Stores customer and bank operator user information';
-- COMMENT ON TABLE accounts IS 'Customer accounts with current balance (one per user)';
-- COMMENT ON TABLE loans IS 'Loans issued to customers with tracking of remaining balance';
-- COMMENT ON TABLE transactions IS 'Audit trail of all account deposits and withdrawals';
-- COMMENT ON TABLE bank_state IS 'Singleton table tracking total bank money available';

-- COMMENT ON COLUMN users.role IS 'Either customer or bank_operator';
-- COMMENT ON COLUMN users.api_key IS 'Unique API key for authentication';
-- COMMENT ON COLUMN accounts.balance IS 'Current account balance, cannot be negative';
-- COMMENT ON COLUMN accounts.is_locked IS 'When true, withdrawals are blocked but deposits allowed';
-- COMMENT ON COLUMN loans.amount IS 'Original loan amount (never changes)';
-- COMMENT ON COLUMN loans.remaining_balance IS 'Amount still owed on the loan';
-- COMMENT ON COLUMN transactions.type IS 'Either deposit or withdrawal';
-- COMMENT ON COLUMN transactions.description IS 'Optional description for the transaction';
-- COMMENT ON COLUMN bank_state.id IS 'Always 1 to enforce singleton pattern';