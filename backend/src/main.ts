import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // ==================== CORS 配置 ====================
  app.enableCors({
    origin: [
      'http://localhost:5173',        // Vite 默认开发服务器
      'http://127.0.0.1:5173',        // localhost 的 IP 地址
      'http://localhost:3000',        // 后端自身
      'http://127.0.0.1:3000',        // 后端 IP 地址
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
      'Origin',
      'X-Requested-With',
      'Content-Type',
      'Accept',
      'Authorization',
      'X-API-Key',
    ],
    credentials: true,                // 允许携带 cookies
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  
  // ==================== 全局异常过滤器 ====================
  app.useGlobalFilters(new AllExceptionsFilter());
  
  // ==================== 全局验证管道 ====================
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,                  // 自动移除未在 DTO 中定义的属性
    forbidNonWhitelisted: true,       // 拒绝包含未定义属性的请求
    transform: true,                  // 自动转换类型
    transformOptions: {
      enableImplicitConversion: true, // 启用隐式类型转换
    },
  }));
  
  // ==================== Swagger API 文档配置 ====================
  const config = new DocumentBuilder()
    .setTitle('SPEED API')
    .setDescription('Software Practice Empirical Evidence Database API')
    .setVersion('1.0')
    .addTag('articles', '文章管理')
    .addTag('search', '搜索功能')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 Swagger docs available at http://localhost:${port}/api`);
  console.log(`🌐 CORS enabled for frontend development`);
  console.log(`🛡️  Global exception filter activated`);
}

bootstrap();