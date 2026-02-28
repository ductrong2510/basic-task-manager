import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { TasksRepo } from './tasks.repo'
import { CreateTaskReqType, UpdateTaskReqType } from './tasks.schema'
import { PaginationQueryType } from 'src/common/schemas/request.schema'
import { isNotFoundPrismaError } from 'src/common/helpers'

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepo: TasksRepo) {}

  create(userId: string, data: CreateTaskReqType) {
    return this.tasksRepo.create({
      ...data,
      userId,
    })
  }

  getTaskList(userId: string, pagination: PaginationQueryType) {
    return this.tasksRepo.list(userId, pagination)
  }

  async getTaskDetail({ userId, taskId }: { userId: string; taskId: string }) {
    const task = await this.tasksRepo.findById(taskId)
    if (!task) {
      throw new NotFoundException('Task không tồn tại hoặc đã bị xoá')
    }
    if (task.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền xem dữ liệu này')
    }
    return task
  }

  async updateTask({ userId, taskId }: { userId: string; taskId: string }, data: UpdateTaskReqType) {
    try {
      const task = await this.tasksRepo.update({ userId, taskId }, data)
      return task
    } catch (error) {
      if (isNotFoundPrismaError(error)) {
        throw new NotFoundException('Task của bạn không tồn tại')
      }
      throw error
    }
  }

  async delete({ userId, taskId }: { userId: string; taskId: string }) {
    try {
      await this.tasksRepo.delete({ userId, taskId })
      return {
        message: 'Xoá thành công.',
      }
    } catch (error) {
      if (isNotFoundPrismaError(error)) {
        throw new NotFoundException('Task của bạn không tồn tại')
      }
      throw error
    }
  }
}
