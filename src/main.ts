// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);
//   app.enableCors(); // нужно, чтобы фронт мог подключаться
//   await app.listen(3001);
//   console.log(`🚀 Server is running on http://localhost:3001`);
// }
// bootstrap();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:3000' });
  await app.listen(3001);
  console.log('🚀 Server running at http://localhost:3001');
}
bootstrap();
