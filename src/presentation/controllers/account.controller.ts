import { Controller, Post, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { OpenAccountUseCase } from '../../application/use-cases/open-account.use-case';
import { CloseAccountUseCase } from '../../application/use-cases/close-account.use-case';
import { LockAccountUseCase } from '../../application/use-cases/lock-account.use-case';
import { UnlockAccountUseCase } from '../../application/use-cases/unlock-account.use-case';
import {
  OpenAccountDto,
  OpenAccountResponseDto,
  CloseAccountResponseDto,
  AccountLockResponseDto,
} from '../dtos/account.dto';
import { ErrorResponseDto } from '../swagger/response-schemas';
import { UserApiKeyAuth } from '../decorators/user-api-key.decorator';
import { AccountManagementAuth } from '../decorators/account-management-auth.decorator';
import { CurrentUser } from '../decorators/current-user.decorator';

@ApiTags('accounts')
@Controller('accounts')
export class AccountController {
  constructor(
    private readonly openAccountUseCase: OpenAccountUseCase,
    private readonly closeAccountUseCase: CloseAccountUseCase,
    private readonly lockAccountUseCase: LockAccountUseCase,
    private readonly unlockAccountUseCase: UnlockAccountUseCase,
  ) {}

  @Post()
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Open a new account',
    description:
      'Creates a new account for the authenticated user. Each user can only have one account.',
  })
  @ApiResponse({
    status: 201,
    description: 'Account opened successfully',
    type: OpenAccountResponseDto,
  })
  @ApiResponse({
    status: 400,
    description:
      'Bad request - validation error or user already has an account',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  async openAccount(
    @Body() openAccountDto: OpenAccountDto,
    @CurrentUser()
    user: { id: string; email: string; name: string; apiKey: string },
  ): Promise<OpenAccountResponseDto> {
    return await this.openAccountUseCase.execute({
      userId: user.id,
    });
  }

  @Delete(':accountId')
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Close an account',
    description:
      'Closes an account owned by the authenticated user. Account can only be closed if balance is exactly 0.',
  })
  @ApiParam({
    name: 'accountId',
    description: 'Account ID to close',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'Account closed successfully',
    type: CloseAccountResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - account cannot be closed (balance is not 0)',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Account not found',
    type: ErrorResponseDto,
  })
  async closeAccount(
    @Param('accountId') accountId: string,
    @CurrentUser()
    user: { id: string; email: string; name: string; apiKey: string },
  ): Promise<CloseAccountResponseDto> {
    return await this.closeAccountUseCase.execute({
      accountId,
      userId: user.id,
    });
  }

  @Post(':id/lock')
  @AccountManagementAuth()
  @ApiOperation({
    summary: 'Lock an account',
    description:
      'Locks an account to prevent withdrawals. Deposits are still allowed. Account owner or bank operator can lock accounts. Operation is idempotent.',
  })
  @ApiParam({
    name: 'id',
    description: 'Account ID to lock',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'Account locked successfully (idempotent operation)',
    type: AccountLockResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 403,
    description:
      'Forbidden - user does not own account and is not bank operator',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Account not found',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 423,
    description: 'Account is locked - withdrawals are blocked',
    type: ErrorResponseDto,
  })
  async lockAccount(
    @Param('id') accountId: string,
    @CurrentUser()
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      apiKey: string;
    },
  ): Promise<AccountLockResponseDto> {
    const account = await this.lockAccountUseCase.execute({
      userId: user.id,
      userRole: user.role,
      accountId,
    });

    return {
      id: account.id,
      userId: account.userId,
      balance: account.balance,
      isLocked: account.isLocked,
      createdAt: account.createdAt,
    };
  }

  @Post(':id/unlock')
  @AccountManagementAuth()
  @ApiOperation({
    summary: 'Unlock an account',
    description:
      'Unlocks an account to allow withdrawals. Account owner or bank operator can unlock accounts. Operation is idempotent.',
  })
  @ApiParam({
    name: 'id',
    description: 'Account ID to unlock',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'Account unlocked successfully (idempotent operation)',
    type: AccountLockResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 403,
    description:
      'Forbidden - user does not own account and is not bank operator',
    type: ErrorResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Account not found',
    type: ErrorResponseDto,
  })
  async unlockAccount(
    @Param('id') accountId: string,
    @CurrentUser()
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      apiKey: string;
    },
  ): Promise<AccountLockResponseDto> {
    const account = await this.unlockAccountUseCase.execute({
      userId: user.id,
      userRole: user.role,
      accountId,
    });

    return {
      id: account.id,
      userId: account.userId,
      balance: account.balance,
      isLocked: account.isLocked,
      createdAt: account.createdAt,
    };
  }
}
