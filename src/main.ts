import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './presentation/filters/global-exception.filter';
import { setupSwagger } from './presentation/swagger/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalFilters(new GlobalExceptionFilter());
  
  setupSwagger(app);
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
