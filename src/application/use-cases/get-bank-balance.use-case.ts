import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { BankStateRepository } from '../../domain/repositories/bank-state.repository.interface';
import { BankBalanceResponseDto } from '../../presentation/dtos/responses/bank-balance.response.dto';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

@Injectable()
export class GetBankBalanceUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.BANK_STATE_REPOSITORY)
    private readonly bankStateRepository: BankStateRepository,
  ) {}

  async execute(): Promise<BankBalanceResponseDto> {
    const bankState = await this.bankStateRepository.findBankState();

    if (!bankState) {
      throw new NotFoundException('Bank state not found');
    }

    return {
      totalMoney: bankState.totalMoney,
    };
  }
}
