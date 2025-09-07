import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty } from 'class-validator';

export class OpenAccountDto {
  @ApiProperty({
    description: 'User ID to open account for',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID(4, { message: 'User ID must be a valid UUID' })
  @IsNotEmpty({ message: 'User ID is required' })
  userId: string;
}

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
    description: 'Account creation date',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
}

export class CloseAccountDto {
  @ApiProperty({
    description: 'Account ID to close',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  @IsUUID(4, { message: 'Account ID must be a valid UUID' })
  @IsNotEmpty({ message: 'Account ID is required' })
  accountId: string;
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
