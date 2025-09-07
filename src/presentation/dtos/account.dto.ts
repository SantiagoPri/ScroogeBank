import { ApiProperty } from '@nestjs/swagger';

export class OpenAccountDto {}

export class OpenAccountResponseDto {
  @ApiProperty({
    description: 'Account unique identifier',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  id: string;

  @ApiProperty({
    description: 'User ID who owns this account',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;

  @ApiProperty({
    description: 'Account balance (always starts at 0)',
    example: 0,
  })
  balance: number;

  @ApiProperty({
    description: 'Whether the account is locked',
    example: false,
  })
  isLocked: boolean;

  @ApiProperty({
    description: 'Account creation date',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
}

export class CloseAccountResponseDto {
  @ApiProperty({
    description: 'Whether the operation was successful',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Operation result message',
    example: 'Account closed successfully',
  })
  message: string;
}

export class AccountLockResponseDto {
  @ApiProperty({
    description: 'Account unique identifier',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  id: string;

  @ApiProperty({
    description: 'User ID who owns this account',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  userId: string;

  @ApiProperty({
    description: 'Current account balance',
    example: 100.5,
  })
  balance: number;

  @ApiProperty({
    description: 'Whether the account is locked',
    example: true,
  })
  isLocked: boolean;

  @ApiProperty({
    description: 'Account creation date',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
}
