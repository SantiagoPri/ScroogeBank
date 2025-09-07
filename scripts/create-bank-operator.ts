#!/usr/bin/env ts-node

import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { CreateUserUseCase } from '../src/application/use-cases/create-user.use-case';
import * as readline from 'readline';

interface BankOperatorData {
  email: string;
  name: string;
}

class BankOperatorCreator {
  private rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  private question(prompt: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(prompt, resolve);
    });
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  async collectBankOperatorData(): Promise<BankOperatorData> {
    console.log('\n🏦 Bank Operator Creation Tool');
    console.log('================================\n');

    let email: string;
    let name: string;

    while (true) {
      email = await this.question('Enter bank operator email: ');
      email = email.trim();

      if (!email) {
        console.log('❌ Email is required. Please try again.\n');
        continue;
      }

      if (!this.validateEmail(email)) {
        console.log('❌ Invalid email format. Please try again.\n');
        continue;
      }

      break;
    }

    while (true) {
      name = await this.question('Enter bank operator name: ');
      name = name.trim();

      if (!name) {
        console.log('❌ Name is required. Please try again.\n');
        continue;
      }

      if (name.length < 2) {
        console.log(
          '❌ Name must be at least 2 characters long. Please try again.\n',
        );
        continue;
      }

      break;
    }

    return { email, name };
  }

  async run(): Promise<void> {
    try {
      const app = await NestFactory.createApplicationContext(AppModule);
      const createUserUseCase = app.get<CreateUserUseCase>(CreateUserUseCase);

      const data = await this.collectBankOperatorData();

      console.log('\n⏳ Creating bank operator...');

      const result = await createUserUseCase.execute({
        email: data.email,
        name: data.name,
        role: 'bank_operator',
      });

      console.log('\n✅ Bank operator created successfully!');
      console.log('=====================================');
      console.log(`📧 Email: ${result.email}`);
      console.log(`👤 Name: ${result.name}`);
      console.log(`🔑 API Key: ${result.apiKey}`);
      console.log('\n⚠️  IMPORTANT: Save this API key securely!');
      console.log('   It will not be shown again.\n');

      await app.close();
    } catch (error) {
      console.error('\n❌ Error creating bank operator:', error);
      process.exit(1);
    } finally {
      this.rl.close();
    }
  }
}

if (require.main === module) {
  const creator = new BankOperatorCreator();
  creator.run().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}
