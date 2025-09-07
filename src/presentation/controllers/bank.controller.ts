import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetBankBalanceUseCase } from '../../application/use-cases/get-bank-balance.use-case';
import { BankBalanceResponseDto } from '../dtos/responses/bank-balance.response.dto';
import { BankOperatorGuard } from '../guards/bank-operator.guard';

@ApiTags('bank')
@Controller('bank')
export class BankController {
  constructor(private readonly getBankBalanceUseCase: GetBankBalanceUseCase) {}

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
}
