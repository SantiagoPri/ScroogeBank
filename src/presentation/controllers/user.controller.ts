import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import {
  GetUserProfileUseCase,
  UserProfileResponse,
} from '../../application/use-cases/get-user-profile.use-case';
import {
  GetUserTransactionsUseCase,
  UserTransactionsResponse,
} from '../../application/use-cases/get-user-transactions.use-case';
import { CreateUserDto, CreateUserResponseDto } from '../dtos/create-user.dto';
import { GetUserTransactionsDto } from '../dtos/get-user-transactions.dto';
import { UserProfileResponseDto } from '../dtos/responses/user-profile.response.dto';
import { UserTransactionsResponseDto } from '../dtos/responses/user-transactions.response.dto';
import { ErrorResponseDto } from '../swagger/response-schemas';
import { UserApiKeyAuth } from '../decorators/user-api-key.decorator';
import { CurrentUser } from '../decorators/current-user.decorator';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserProfileUseCase: GetUserProfileUseCase,
    private readonly getUserTransactionsUseCase: GetUserTransactionsUseCase,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new customer user',
    description:
      'Creates a new customer user with a unique API key. Email must be unique.',
  })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    type: CreateUserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - validation error or email already exists',
    type: ErrorResponseDto,
  })
  async createUser(
    @Body() createUserDto: CreateUserDto,
  ): Promise<CreateUserResponseDto> {
    const result = await this.createUserUseCase.execute({
      email: createUserDto.email,
      name: createUserDto.name,
    });

    return result;
  }

  @Get('profile')
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Get user profile',
    description:
      "Retrieves the authenticated user's profile information including account details if available.",
  })
  @ApiResponse({
    status: 200,
    description: 'User profile retrieved successfully',
    type: UserProfileResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  async getUserProfile(
    @CurrentUser()
    user: {
      id: string;
      email: string;
      name: string;
      apiKey: string;
    },
  ): Promise<UserProfileResponse> {
    return await this.getUserProfileUseCase.execute(user.id);
  }

  @Get('transactions')
  @UserApiKeyAuth()
  @ApiOperation({
    summary: 'Get user transactions',
    description:
      'Retrieves paginated list of transactions for the authenticated user.',
  })
  @ApiResponse({
    status: 200,
    description: 'User transactions retrieved successfully',
    type: UserTransactionsResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing API key',
    type: ErrorResponseDto,
  })
  async getUserTransactions(
    @Query() queryDto: GetUserTransactionsDto,
    @CurrentUser()
    user: { id: string; email: string; name: string; apiKey: string },
  ): Promise<UserTransactionsResponse> {
    return await this.getUserTransactionsUseCase.execute(
      user.id,
      queryDto.page || 1,
      queryDto.limit || 10,
    );
  }
}
