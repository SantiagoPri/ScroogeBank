import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { AccountController } from './controllers/account.controller';
import { ApplicationModule } from '../application/application.module';

@Module({
  imports: [ApplicationModule],
  controllers: [UserController, AccountController],
})
export class PresentationModule {}
