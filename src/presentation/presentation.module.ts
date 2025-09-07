import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { AccountController } from './controllers/account.controller';
import { ApplicationModule } from '../application/application.module';
import { UserApiKeyGuard } from './guards/user-api-key.guard';

@Module({
  imports: [ApplicationModule],
  controllers: [UserController, AccountController],
  providers: [UserApiKeyGuard],
})
export class PresentationModule {}
