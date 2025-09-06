-- Scrooge Bank Sample Data Seeding Scrip
-- This script inserts sample data for development and testing
-- Provides realistic banking scenarios for API testing

-- Ensure we're working with the scrooge_bank database
\c scrooge_bank;

-- Initialize bank with $250,000 available money
INSERT INTO bank_state (id, total_money, last_updated) 
VALUES (1, 250000.00, CURRENT_TIMESTAMP)
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Users
-- Create one bank operator and one customer with known API keys for testing

-- Bank Operator - has administrative access to banking operations
INSERT INTO users (id, email, name, role, api_key, created_at) 
VALUES (
    uuid_generate_v4(),
    'operator@scroogebank.com',
    'Bank Operator',
    'bank_operator',
    'scr_dev_operator123',
    CURRENT_TIMESTAMP
) ON CONFLICT (email) DO NOTHING;

-- Customer - regular banking customer with account
INSERT INTO users (id, email, name, role, api_key, created_at) 
VALUES (
    uuid_generate_v4(),
    'customer@example.com', 
    'John Customer',
    'customer',
    'scr_dev_customer456',
    CURRENT_TIMESTAMP
) ON CONFLICT (email) DO NOTHING;

-- Store customer user_id for account creation
-- Using a variable to maintain referential integrity
DO $$
DECLARE
    customer_user_id UUID;
    customer_account_id UUID;
BEGIN
    -- Get the customer user ID
    SELECT id INTO customer_user_id 
    FROM users 
    WHERE email = 'customer@example.com';
    
    -- Insert Customer Account with $1,000 starting balance
    INSERT INTO accounts (id, user_id, balance, created_at) 
    VALUES (
        uuid_generate_v4(),
        customer_user_id,
        1000.00,
        CURRENT_TIMESTAMP
    ) ON CONFLICT (user_id) DO NOTHING;
    
    -- Get the customer account ID for transaction history
    SELECT id INTO customer_account_id 
    FROM accounts 
    WHERE user_id = customer_user_id;
    
    -- Insert Sample Transactions (Transaction History)
    -- These show a realistic pattern of banking activity
    
    -- Initial deposit transaction
    INSERT INTO transactions (id, account_id, type, amount, timestamp) 
    VALUES (
        uuid_generate_v4(),
        customer_account_id,
        'deposit',
        1000.00,
        CURRENT_TIMESTAMP - INTERVAL '7 days'
    );
    
    -- Recent deposit
    INSERT INTO transactions (id, account_id, type, amount, timestamp) 
    VALUES (
        uuid_generate_v4(),
        customer_account_id,
        'deposit',
        250.00,
        CURRENT_TIMESTAMP - INTERVAL '3 days'
    );
    
    -- Withdrawal transaction  
    INSERT INTO transactions (id, account_id, type, amount, timestamp) 
    VALUES (
        uuid_generate_v4(),
        customer_account_id,
        'withdrawal',
        150.00,
        CURRENT_TIMESTAMP - INTERVAL '2 days'
    );
    
    -- Another deposit
    INSERT INTO transactions (id, account_id, type, amount, timestamp) 
    VALUES (
        uuid_generate_v4(),
        customer_account_id,
        'deposit',
        100.00,
        CURRENT_TIMESTAMP - INTERVAL '1 day'
    );
    
    -- Insert Sample Loan
    -- Customer has taken a loan with remaining balance
    INSERT INTO loans (id, user_id, amount, remaining_balance, created_at) 
    VALUES (
        uuid_generate_v4(),
        customer_user_id,
        5000.00,  -- Original loan amount
        3750.00,  -- Still owes $3,750 (paid $1,250 so far)
        CURRENT_TIMESTAMP - INTERVAL '30 days'  -- Loan taken 30 days ago
    );
    
END $$;

-- Display seeded data for verification
-- This helps developers confirm the data was inserted correctly

SELECT 'USERS SEEDED:' as info;
SELECT email, name, role, api_key FROM users ORDER BY role, email;

SELECT 'ACCOUNTS SEEDED:' as info;
SELECT a.balance, u.email as user_email 
FROM accounts a 
JOIN users u ON a.user_id = u.id;

SELECT 'TRANSACTIONS SEEDED:' as info;
SELECT t.type, t.amount, t.timestamp, u.email as user_email
FROM transactions t
JOIN accounts a ON t.account_id = a.id  
JOIN users u ON a.user_id = u.id
ORDER BY t.timestamp DESC;

SELECT 'LOANS SEEDED:' as info;
SELECT l.amount, l.remaining_balance, l.created_at, u.email as user_email
FROM loans l
JOIN users u ON l.user_id = u.id;

SELECT 'BANK STATE SEEDED:' as info;
SELECT total_money, last_updated FROM bank_state WHERE id = 1;

-- Summary for developers
SELECT 'SEED DATA SUMMARY:' as info;
SELECT 
    'Development API Keys: scr_dev_operator123 (operator), scr_dev_customer456 (customer)' as api_keys,
    'Customer Account Balance: $1,200.00' as balance_info,
    'Sample Loan: $5,000 original, $3,750 remaining' as loan_info,
    'Bank Total: $250,000 available' as bank_info;