import {
  Controller,
  Post,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { DepositMoneyUseCase } from '../../application/use-cases/deposit-money.use-case';
import { WithdrawMoneyUseCase } from '../../application/use-cases/withdraw-money.use-case';
import { UserApiKeyAuth } from '../decorators/user-api-key.decorator';
import { CurrentUser } from '../decorators/current-user.decorator';
import {
  DepositRequestDto,
  WithdrawRequestDto,
  AccountResponseDto,
} from '../dtos/deposit.dto';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(
    private readonly depositMoneyUseCase: DepositMoneyUseCase,
    private readonly withdrawMoneyUseCase: WithdrawMoneyUseCase,
  ) {}

  @Post('accounts/:accountId/deposit')
  @HttpCode(HttpStatus.OK)
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Deposit money to account',
    description:
      'Deposits money to the specified account. The account must belong to the authenticated user.',
  })
  @ApiParam({
    name: 'accountId',
    description: 'ID of the account to deposit to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Money deposited successfully',
    type: AccountResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid deposit amount',
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid API key',
  })
  @ApiResponse({
    status: 403,
    description: 'Account access denied - account does not belong to user',
  })
  @ApiResponse({
    status: 404,
    description: 'Account not found',
  })
  async deposit(
    @Param('accountId') accountId: string,
    @Body() depositDto: DepositRequestDto,
    @CurrentUser()
    user: { id: string; email: string; name: string; apiKey: string },
  ): Promise<AccountResponseDto> {
    const updatedAccount = await this.depositMoneyUseCase.execute(
      user.id,
      accountId,
      depositDto.amount,
    );

    return {
      id: updatedAccount.id,
      userId: updatedAccount.userId,
      balance: updatedAccount.balance,
      createdAt: updatedAccount.createdAt,
    };
  }

  @Post('accounts/:accountId/withdraw')
  @HttpCode(HttpStatus.OK)
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Withdraw money from account',
    description:
      'Withdraws money from the specified account. The account must belong to the authenticated user and have sufficient funds.',
  })
  @ApiParam({
    name: 'accountId',
    description: 'ID of the account to withdraw from',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Money withdrawn successfully',
    type: AccountResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid withdrawal amount or insufficient funds',
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid API key',
  })
  @ApiResponse({
    status: 403,
    description: 'Account access denied - account does not belong to user',
  })
  @ApiResponse({
    status: 404,
    description: 'Account not found',
  })
  async withdraw(
    @Param('accountId') accountId: string,
    @Body() withdrawDto: WithdrawRequestDto,
    @CurrentUser()
    user: { id: string; email: string; name: string; apiKey: string },
  ): Promise<AccountResponseDto> {
    const updatedAccount = await this.withdrawMoneyUseCase.execute(
      user.id,
      accountId,
      withdrawDto.amount,
    );

    return {
      id: updatedAccount.id,
      userId: updatedAccount.userId,
      balance: updatedAccount.balance,
      createdAt: updatedAccount.createdAt,
    };
  }
}
