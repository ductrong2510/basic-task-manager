import z from 'zod'
import { createZodDto } from 'nestjs-zod'
import { TaskStatus } from 'src/common/constants/tasks.contants'

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  status: z.enum(TaskStatus),
  userId: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export const TaskListSchema = z.object({
  data: z.array(TaskSchema),
  totalItems: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
})

export const CreateTaskReqSchema = TaskSchema.pick({
  title: true,
  description: true,
})
  .extend({
    status: z.enum(TaskStatus).optional(),
  })
  .strict()

export const UpdateTaskReqSchema = TaskSchema.pick({
  title: true,
  description: true,
  status: true,
})
  .partial()
  .strict()

export const TaskParamSchema = TaskSchema.pick({
  id: true,
}).strict()

export type TaskType = z.infer<typeof TaskSchema>
export type TaskListType = z.infer<typeof TaskListSchema>
export type CreateTaskReqType = z.infer<typeof CreateTaskReqSchema>
export type UpdateTaskReqType = z.infer<typeof UpdateTaskReqSchema>

export class CreateTaskReqDto extends createZodDto(CreateTaskReqSchema) {}
export class UpdateTaskReqDto extends createZodDto(CreateTaskReqSchema) {}
export class TaskParamDto extends createZodDto(TaskParamSchema) {}
