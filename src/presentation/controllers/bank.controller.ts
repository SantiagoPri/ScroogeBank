import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetBankBalanceUseCase } from '../../application/use-cases/get-bank-balance.use-case';
import {
  GetAllTransactionsUseCase,
  AllTransactionsResponse,
} from '../../application/use-cases/get-all-transactions.use-case';
import { BankBalanceResponseDto } from '../dtos/responses/bank-balance.response.dto';
import { GetAllTransactionsDto } from '../dtos/get-all-transactions.dto';
import { AllTransactionsResponseDto } from '../dtos/responses/all-transactions.response.dto';
import { BankOperatorGuard } from '../guards/bank-operator.guard';
import { ErrorResponseDto } from '../swagger/response-schemas';

@ApiTags('bank')
@Controller('bank')
export class BankController {
  constructor(
    private readonly getBankBalanceUseCase: GetBankBalanceUseCase,
    private readonly getAllTransactionsUseCase: GetAllTransactionsUseCase,
  ) {}

  @Get('balance')
  @UseGuards(BankOperatorGuard)
  @ApiOperation({ summary: 'Get total bank balance' })
  @ApiResponse({
    status: 200,
    description: 'Bank balance retrieved successfully',
    type: BankBalanceResponseDto,
  })
  @ApiResponse({ status: 403, description: 'Bank operator access required' })
  @ApiResponse({ status: 404, description: 'Bank state not found' })
  async getBankBalance(): Promise<BankBalanceResponseDto> {
    return this.getBankBalanceUseCase.execute();
  }

  @Get('transactions')
  @UseGuards(BankOperatorGuard)
  @ApiOperation({
    summary: 'Get all transactions',
    description:
      'Retrieves paginated list of all transactions in the system. Only accessible by bank operators.',
  })
  @ApiResponse({
    status: 200,
    description: 'All transactions retrieved successfully',
    type: AllTransactionsResponseDto,
  })
  @ApiResponse({
    status: 403,
    description: 'Bank operator access required',
    type: ErrorResponseDto,
  })
  async getAllTransactions(
    @Query() queryDto: GetAllTransactionsDto,
  ): Promise<AllTransactionsResponse> {
    return await this.getAllTransactionsUseCase.execute(
      queryDto.page || 1,
      queryDto.limit || 10,
    );
  }
}
