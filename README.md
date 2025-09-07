# Scrooge Bank API

A robust banking API built with NestJS and TypeScript, designed for technically savvy customers who need programmatic access to banking operations. Features secure API key authentication, comprehensive transaction management, and loan processing capabilities.

## 🏦 Features

- **Account Management - DONE**: Create and manage customer accounts with secure balance tracking
- **Transaction Processing - DONE**: Handle deposits and withdrawals
- **API Key Authentication - DONE**: Secure access with role-based permissions (customer vs operator)
- **Comprehensive Documentation - DONE**: Interactive Swagger API documentation
- **Clean Architecture - DONE**: Domain-driven design with proper separation of concerns
- **Account Lock/Unlock - DONE**: Freeze accounts to prevent withdrawals while allowing deposits, read explanation at end of page
- **End to End testing - TODO**: Create end to end testing for 2 or 3 endpoints in a single flow
- **Loan System - TODO**: Apply for loans and manage repayment schedules

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Docker Desktop** (required for PostgreSQL database)
  - Download from [https://www.docker.com/get-started](https://www.docker.com/get-started)
  - Ensure Docker is running before proceeding with setup
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

## 🚀 Quick Start

Follow these steps to get the Scrooge Bank API up and running:

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ScroogeBank
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Database

```bash
docker-compose up -d
```

This will:

- Start PostgreSQL container with Docker
- Create database tables and relationships automatically

### 4. Initialize Database (Required)

```bash
npm run db:seed
```

This will:

- Set up the initial bank state with $250,000
- Create essential test users with API keys
- Provide a clean starting state for testing

### 5. Start the API Server

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## 🔑 Test API Keys

After running `npm run db:seed`, these pre-configured API keys are available for testing:

- **Bank Operator**: `scr_op_789xyz456abc123def890ghi567jkl234`
  - Full access to all banking operations including account lock/unlock
  - Can view bank reserves and system statistics
  - Can manage any customer account
- **Customer**: `scr_cust_412edab1365d3afc406100fab1fcc731`
  - Can create and manage personal account
  - Can deposit, withdraw, apply for loans
  - Can lock/unlock own account
  - Starts with clean state - no pre-existing account or data

Use these keys in the `x-api-key` header when making API requests.

## 👤 Creating Bank Operators

For production deployments, create additional bank operators using the secure CLI tool:

```bash
npm run create-operator
```

This interactive command will:

- Prompt for bank operator email and name
- Generate a secure API key
- Store the operator in the database
- Display the API key **once** (save it securely!)

### Security Design

**Why CLI-only for bank operators?**

Bank operator creation is intentionally **not exposed via API** for security reasons

## 📚 API Documentation

Once the server is running, visit the interactive Swagger documentation:

**http://localhost:3000/api/docs**

The documentation includes:

- Complete API reference with request/response examples
- Authentication setup (click "Authorize" and enter an API key)
- Interactive testing interface for all endpoints
- Detailed schema definitions and validation rules

## 💾 Database Management

Useful commands for database operations:

## 🏗 Architecture

This project follows Clean Architecture principles with clear separation of concerns:

```
src/
├── domain/          # Business entities and rules
├── application/     # Use cases and business logic orchestration
├── infrastructure/  # Database, external services
└── presentation/    # REST controllers, DTOs, Swagger docs
```

## Self-Directed User Story

"As an account owner, I should be able to lock/unlock my account to prevent unauthorized withdrawals while still allowing deposits."

**Why did you decide to pick that story?**

Real banking need: Account freezing is a standard security feature in actual banks
Shows advanced domain logic: Conditional business rules (block withdrawals, allow deposits)
Demonstrates proper error handling: Using 423 Locked HTTP status code appropriately

**What is the user value this story delivers?**

Security: Users can instantly stop unauthorized withdrawals if their account is compromised
Flexibility: Deposits still work (salary, refunds) while account is frozen for investigation
Self-service: No need to contact customer support for basic account security

Simple, practical banking security that users actually need.
