import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { CreateUserDto, CreateUserResponseDto } from '../dtos/create-user.dto';
import { ErrorResponseDto } from '../swagger/response-schemas';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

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
}
