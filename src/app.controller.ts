import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'
import { Public } from './common/decorators/public.decorator'
import { ResponseMessage } from './common/decorators/response-message.decorator'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public()
  @ResponseMessage('Chào mừng đến với Task Manager API')
  getHello() {
    this.appService.getHello()
  }
}
