import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/shared/services/prisma.service'
import { CreateTaskReqType, TaskListType, TaskType, UpdateTaskReqType } from './tasks.schema'
import { PaginationQueryType } from 'src/common/schemas/request.schema'

@Injectable()
export class TasksRepo {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateTaskReqType & { userId: string }): Promise<TaskType> {
    return this.prismaService.task.create({
      data,
    })
  }

  findById(id: string): Promise<TaskType | null> {
    return this.prismaService.task.findUnique({
      where: {
        id,
      },
    })
  }

  async list(userId: string, pagination: PaginationQueryType): Promise<TaskListType> {
    const { page, limit } = pagination
    const skip = (page - 1) * limit
    const take = limit
    const [count, data] = await Promise.all([
      this.prismaService.task.count({
        where: {
          userId,
        },
      }),
      this.prismaService.task.findMany({
        where: {
          userId,
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip,
        take,
      }),
    ])
    return {
      data,
      page,
      limit,
      totalItems: count,
      totalPages: Math.ceil(count / limit),
    }
  }

  update({ userId, taskId }: { userId: string; taskId: string }, data: UpdateTaskReqType) {
    return this.prismaService.task.update({
      where: {
        id: taskId,
        userId,
      },
      data,
    })
  }

  delete({ userId, taskId }: { userId: string; taskId: string }) {
    return this.prismaService.task.delete({
      where: {
        id: taskId,
        userId,
      },
    })
  }
}
