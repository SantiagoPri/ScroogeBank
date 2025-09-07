import { ApiProperty } from '@nestjs/swagger';

class UserInfoDto {
  @ApiProperty({
    description: 'User unique identifier',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'User email address',
    example: 'john.doe@example.com',
  })
  email: string;

  @ApiProperty({
    description: 'User full name',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'User role',
    example: 'customer',
    enum: ['customer', 'bank_operator'],
  })
  role: string;
}

class AccountInfoDto {
  @ApiProperty({
    description: 'Account unique identifier',
    example: '456e7890-e12b-34d5-a678-901234567890',
  })
  id: string;

  @ApiProperty({
    description: 'Account balance',
    example: 1500.75,
  })
  balance: number;

  @ApiProperty({
    description: 'Account creation date',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
}

export class UserProfileResponseDto {
  @ApiProperty({
    description: 'User information',
    type: UserInfoDto,
  })
  user: UserInfoDto;

  @ApiProperty({
    description: 'User account information (null if no account exists)',
    type: AccountInfoDto,
    nullable: true,
  })
  account: AccountInfoDto | null;
}
