# Scrooge Bank API

A robust banking API built with NestJS and TypeScript, designed for technically savvy customers who need programmatic access to banking operations. Features secure API key authentication, comprehensive transaction management, and loan processing capabilities.

## 🏦 Features

- **Account Management**: Create and manage customer accounts with secure balance tracking
- **Transaction Processing**: Handle deposits and withdrawals with complete audit trails  
- **Loan System**: Apply for loans and manage repayment schedules
- **Bank Operations**: Monitor total bank reserves and system health
- **API Key Authentication**: Secure access with role-based permissions (customer vs operator)
- **Comprehensive Documentation**: Interactive Swagger API documentation
- **Clean Architecture**: Domain-driven design with proper separation of concerns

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

### 4. Start the API Server
```bash
npm run start:dev
```

### 5. Add Sample Data (Optional)
```bash
npm run db:seed
```
This will populate the database with test users, accounts, transactions, and loan data.

The API will be available at `http://localhost:3000`

## 🔑 Test API Keys

After running `npm run db:seed`, these pre-configured API keys are available for testing:

- **Bank Operator**: `scr_dev_operator123`
  - Full access to all banking operations
  - Can view bank reserves and system statistics
  
- **Customer**: `scr_dev_customer456`  
  - Access to personal account operations
  - Can deposit, withdraw, apply for loans
  - Pre-loaded with $1,200 balance and sample transaction history

Use these keys in the `x-api-key` header when making API requests.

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

```bash
# Start database container
docker-compose up -d

# Stop database container  
docker-compose down

# Add sample data to existing database
npm run db:seed

# Fresh database (removes all data)
docker-compose down -v && docker-compose up -d

# View database logs
docker-compose logs postgres

# Connect directly to database
docker exec -it scrooge_bank_db psql -U postgres -d scrooge_bank
```

## 🛠 Development Commands

```bash
# Start development server with hot reload
npm run start:dev

# Build production bundle
npm run build

# Run tests
npm test

# Run end-to-end tests
npm run test:e2e

# Lint and format code
npm run lint
npm run format
```

## 🏗 Architecture

This project follows Clean Architecture principles with clear separation of concerns:

```
src/
├── domain/          # Business entities and rules
├── application/     # Use cases and business logic orchestration
├── infrastructure/  # Database, external services
└── presentation/    # REST controllers, DTOs, Swagger docs
```

## 🔧 Troubleshooting

### Docker Issues

**Problem**: "Docker is not running" error
- **Solution**: Start Docker Desktop and wait for it to fully initialize

**Problem**: "Port 5432 is already in use"  
- **Solution**: Stop existing PostgreSQL services or change the port in `docker-compose.yml`

**Problem**: Database container fails to start
- **Solution**: Check logs with `docker-compose logs postgres` and ensure sufficient disk space

### Application Issues

**Problem**: "Cannot connect to database" error
- **Solution**: Ensure database container is running with `npm run db:start`
- Verify connection settings in `.env` file match `docker-compose.yml`

**Problem**: API returns 401 Unauthorized
- **Solution**: Include valid `x-api-key` header in requests
- Use test keys: `scr_dev_operator123` or `scr_dev_customer456`

**Problem**: Missing sample data
- **Solution**: Add sample data with `npm run db:seed`

### Development Issues

**Problem**: TypeScript compilation errors
- **Solution**: Ensure all dependencies installed with `npm install`
- Check Node.js version compatibility (v18+ recommended)

**Problem**: ESLint/Prettier formatting conflicts
- **Solution**: Run `npm run format` followed by `npm run lint`

---

## 📞 Support

For technical issues or questions about this banking API:

1. Check the troubleshooting section above
2. Review the Swagger documentation at `/api/docs`
3. Examine the database schema in `database/init.sql`
4. Check application logs for detailed error messages

Built with ❤️ using NestJS, TypeScript, and PostgreSQL