import { Injectable, Inject } from '@nestjs/common';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface UserProfileResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  account: {
    id: string;
    balance: number;
    createdAt: Date;
  } | null;
}

@Injectable()
export class GetUserProfileUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(userId: string): Promise<UserProfileResponse> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const account = await this.accountRepository.findByUserId(userId);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      account: account
        ? {
            id: account.id,
            balance: account.balance,
            createdAt: account.createdAt,
          }
        : null,
    };
  }
}
