import { ApiProperty } from '@nestjs/swagger';

export class AllTransactionDto {
  @ApiProperty({
    description: 'Transaction unique identifier',
    example: '789e0123-e45b-67c8-d901-234567890123',
  })
  id: string;

  @ApiProperty({
    description: 'Account ID associated with the transaction',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  accountId: string;

  @ApiProperty({
    description: 'User ID who performed the transaction',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;

  @ApiProperty({
    description: 'Transaction type',
    example: 'deposit',
    enum: ['deposit', 'withdrawal'],
  })
  type: string;

  @ApiProperty({
    description: 'Transaction amount',
    example: 100.5,
  })
  amount: number;

  @ApiProperty({
    description: 'Transaction description',
    example: 'Deposit to account',
  })
  description: string;

  @ApiProperty({
    description: 'Transaction creation date',
    example: '2023-01-01T12:00:00.000Z',
  })
  createdAt: Date;
}

class PaginationDto {
  @ApiProperty({
    description: 'Current page number',
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'Number of items per page',
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'Total number of items',
    example: 25,
  })
  total: number;

  @ApiProperty({
    description: 'Whether there is a next page',
    example: true,
  })
  hasNext: boolean;

  @ApiProperty({
    description: 'Whether there is a previous page',
    example: false,
  })
  hasPrev: boolean;
}

export class AllTransactionsResponseDto {
  @ApiProperty({
    description: 'List of all transactions',
    type: [AllTransactionDto],
  })
  transactions: AllTransactionDto[];

  @ApiProperty({
    description: 'Pagination information',
    type: PaginationDto,
  })
  pagination: PaginationDto;
}
