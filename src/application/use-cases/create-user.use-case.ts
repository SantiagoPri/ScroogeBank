import { Injectable, Inject } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UserAlreadyExistsException } from '../../domain/exceptions/user-already-exists.exception';
import { ApiKeyGeneratorService } from '../services/api-key-generator.service';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface CreateUserRequest {
  email: string;
  name: string;
  role?: 'customer' | 'bank_operator';
}

export interface CreateUserResponse {
  id: string;
  email: string;
  name: string;
  apiKey: string;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly apiKeyGenerator: ApiKeyGeneratorService,
  ) {}

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    const existingUser = await this.userRepository.findByEmail(request.email);
    if (existingUser) {
      throw new UserAlreadyExistsException(request.email);
    }

    const role = request.role || 'customer';
    const apiKey = this.apiKeyGenerator.generateApiKey(role);

    const user = new User(
      randomUUID(),
      request.email,
      request.name,
      role,
      apiKey,
      new Date(),
    );

    const createdUser = await this.userRepository.create(user);

    return {
      id: createdUser.id,
      email: createdUser.email,
      name: createdUser.name,
      apiKey: createdUser.apiKey,
    };
  }
}
