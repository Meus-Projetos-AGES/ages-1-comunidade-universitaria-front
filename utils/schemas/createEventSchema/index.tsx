import { z } from 'zod'

export const createEventSchema = z.object({
  eventImage: z.string({ required_error: 'Campo obrigatório' }),
  eventName: z
    .string({ required_error: 'Campo obrigatório' })
    .trim()
    .max(250, 'Limite de caracteres atingido'),
  address: z
    .string({ required_error: 'Campo obrigatório' })
    .trim()
    .max(250, 'Limite de caracteres atingido'),
  date: z.coerce.date({ required_error: 'Campo obrigatório' }),
  time: z.coerce.date({ required_error: 'Campo obrigatório' }),
  description: z.string({ required_error: 'Campo obrigatório' }),
  isFree: z.boolean(),
  price: z.coerce.string({ required_error: 'Campo obrigatório' }),
  tags: z.string({ required_error: 'Campo obrigatório' }),
  spot: z.string({ required_error: 'Campo obrigatório' }),
})
