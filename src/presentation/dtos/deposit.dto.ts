import { IsNumber, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class DepositRequestDto {
  @ApiProperty({
    description: 'Amount to deposit',
    example: 100.5,
    minimum: 0.01,
  })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Amount must be a valid number with at most 2 decimal places' },
  )
  @IsPositive({ message: 'Amount must be positive' })
  @Transform(({ value }) => parseFloat(value))
  amount: number;
}

export class WithdrawRequestDto {
  @ApiProperty({
    description: 'Amount to withdraw',
    example: 50.25,
    minimum: 0.01,
  })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Amount must be a valid number with at most 2 decimal places' },
  )
  @IsPositive({ message: 'Amount must be positive' })
  @Transform(({ value }) => parseFloat(value))
  amount: number;
}

export class AccountResponseDto {
  @ApiProperty({
    description: 'Account ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'User ID who owns the account',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  userId: string;

  @ApiProperty({
    description: 'Current account balance',
    example: 1250.75,
  })
  balance: number;

  @ApiProperty({
    description: 'Account creation date',
    example: '2024-01-15T10:30:00Z',
  })
  createdAt: Date;
}
