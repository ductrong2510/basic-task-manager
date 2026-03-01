import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './modules/auth/auth.module'
import { SharedModule } from './shared/shared.module'
import { CommonModule } from './common/common.module'
import { TasksModule } from './modules/tasks/tasks.module'
import { APP_FILTER } from '@nestjs/core'
import { GlobalExceptionFilter } from './common/filters/global-exception.filter'

@Module({
  imports: [AuthModule, SharedModule, CommonModule, TasksModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
