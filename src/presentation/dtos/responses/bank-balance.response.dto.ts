import { ApiProperty } from '@nestjs/swagger';

export class BankBalanceResponseDto {
  @ApiProperty({
    description: 'Total money in the bank',
    example: 1000000.5,
    type: 'number',
  })
  totalMoney: number;
}
