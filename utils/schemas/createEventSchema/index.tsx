import { z } from 'zod'

const createEventPriceSchema = z.discriminatedUnion('isFree', [
  z.object({
    isFree: z.literal(false),
    price: z.string({ required_error: 'Campo obrigatório' }),
  }),
  z.object({
    isFree: z.literal(true),
    price: z.null(),
  }),
])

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
  spot: z.string({ required_error: 'Campo obrigatório' }),
  date: z.coerce.date({ required_error: 'Campo obrigatório' }),
  time: z.coerce.date({ required_error: 'Campo obrigatório' }),
  description: z.string({ required_error: 'Campo obrigatório' }),
  createEventPriceSchema,
  tags: z.array(z.number({ required_error: 'Campo obrigatório' })),
})
