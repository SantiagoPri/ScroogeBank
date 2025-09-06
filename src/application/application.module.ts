import { Module } from '@nestjs/common';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { ApiKeyGeneratorService } from './services/api-key-generator.service';
import { PersistenceModule } from '../infrastructure/persistence/persistence.module';

@Module({
  imports: [PersistenceModule],
  providers: [CreateUserUseCase, ApiKeyGeneratorService],
  exports: [CreateUserUseCase, ApiKeyGeneratorService],
})
export class ApplicationModule {}
