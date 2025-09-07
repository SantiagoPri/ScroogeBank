import { Controller, Post, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { OpenAccountUseCase } from '../../application/use-cases/open-account.use-case';
import { CloseAccountUseCase } from '../../application/use-cases/close-account.use-case';
import {
  OpenAccountDto,
  OpenAccountResponseDto,
  CloseAccountResponseDto,
} from '../dtos/account.dto';
import { ErrorResponseDto } from '../swagger/response-schemas';

@ApiTags('accounts')
@Controller('accounts')
export class AccountController {
  constructor(
    private readonly openAccountUseCase: OpenAccountUseCase,
    private readonly closeAccountUseCase: CloseAccountUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Open a new account',
    description:
      'Creates a new account for a user. Each user can only have one account.',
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
  async openAccount(
    @Body() openAccountDto: OpenAccountDto,
  ): Promise<OpenAccountResponseDto> {
    return await this.openAccountUseCase.execute({
      userId: openAccountDto.userId,
    });
  }

  @Delete(':accountId')
  @ApiOperation({
    summary: 'Close an account',
    description:
      'Closes an account. Account can only be closed if balance is exactly 0.',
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
    status: 404,
    description: 'Account not found',
    type: ErrorResponseDto,
  })
  async closeAccount(
    @Param('accountId') accountId: string,
  ): Promise<CloseAccountResponseDto> {
    return await this.closeAccountUseCase.execute({
      accountId,
    });
  }
}
