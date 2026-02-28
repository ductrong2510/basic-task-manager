import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common'
import { TasksService } from './tasks.service'
import { UserId } from 'src/common/decorators/user-id.decorator'
import { PaginationQueryDto } from 'src/common/schemas/request.schema'
import { CreateTaskReqDto, TaskParamDto, UpdateTaskReqDto } from './tasks.schema'

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  list(@UserId() userId: string, @Query() query: PaginationQueryDto) {
    return this.tasksService.getTaskList(userId, query)
  }

  @Get(':id')
  getDetail(@UserId() userId: string, @Param() param: TaskParamDto) {
    return this.tasksService.getTaskDetail({ userId, taskId: param.id })
  }

  @Post()
  create(@UserId() userId: string, @Body() body: CreateTaskReqDto) {
    return this.tasksService.create(userId, body)
  }

  @Patch(':id')
  update(@UserId() userId: string, @Param() param: TaskParamDto, @Body() body: UpdateTaskReqDto) {
    return this.tasksService.updateTask({ userId, taskId: param.id }, body)
  }

  @Delete(':id')
  delete(@UserId() userId: string, @Param() param: TaskParamDto) {
    return this.tasksService.delete({ userId, taskId: param.id })
  }
}
