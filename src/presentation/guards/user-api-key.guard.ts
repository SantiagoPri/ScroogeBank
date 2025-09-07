import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { Request } from 'express';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { REPOSITORY_TOKENS } from '../../application/tokens/repository.tokens';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    name: string;
    apiKey: string;
  };
}

@Injectable()
export class UserApiKeyGuard implements CanActivate {
  constructor(
    @Inject(REPOSITORY_TOKENS.USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const apiKey = request.headers['x-api-key'] as string;

    if (!apiKey) {
      throw new UnauthorizedException('API key is required');
    }

    const user = await this.userRepository.findByApiKey(apiKey);

    if (!user) {
      throw new UnauthorizedException('Invalid API key');
    }

    request.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      apiKey: user.apiKey,
    };

    return true;
  }
}
