import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { BaseService } from './common/services/base/base.service';

@Module({
  imports: [ConfigModule.forRoot(), PrismaModule, TasksModule],
  controllers: [AppController],
  providers: [AppService, BaseService],
})
export class AppModule {}
