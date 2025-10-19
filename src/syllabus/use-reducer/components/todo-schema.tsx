import { z } from 'zod'

export const todoSchema = z.object({
  title: z
    .string()
    .min(1, { message: 'Title is required' })
    .min(3, { message: 'Title must be at least 3 characters' })
    .max(100, { message: 'Title must not exceed 100 characters' }),
  description: z
    .string()
    .max(500, { message: 'Description must not exceed 500 characters' })
    .optional()
    .or(z.literal('')),
  date: z
    .date({ message: 'Please select a valid date' })
    .min(new Date(new Date().setHours(0, 0, 0, 0)), {
      message: 'Date cannot be in the past',
    }),
})

export type TodoFormData = z.infer<typeof todoSchema>
