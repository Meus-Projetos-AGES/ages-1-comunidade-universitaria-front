import { ImagePickerAsset } from 'expo-image-picker'
import { z } from 'zod'

const createEventPriceSchema = z.discriminatedUnion('isFree', [
  z.object({
    isFree: z.literal(false),
    price: z
      .string({ required_error: 'Campo obrigatório' })
      .min(1, 'Campo obrigatório'),
  }),
  z.object({
    isFree: z.literal(true),
    price: z.string().optional(),
  }),
])

export const createEventSchema = z.object({
  eventImage: z.custom<ImagePickerAsset>(),
  title: z
    .string({ required_error: 'Campo obrigatório' })
    .min(1, 'Campo obrigatório')
    .max(255, 'Limite de caracteres atingido'),
  address: z
    .string({ required_error: 'Campo obrigatório' })
    .min(1, 'Campo obrigatório')
    .max(255, 'Limite de caracteres atingido'),
  spot: z
    .string({ required_error: 'Campo obrigatório' })
    .min(1, 'Campo obrigatório')
    .max(255, 'Limite de caracteres atingido'),
  date: z.coerce.date({ required_error: 'Campo obrigatório' }),
  time: z.coerce.date({ required_error: 'Campo obrigatório' }),
  description: z
    .string({ required_error: 'Campo obrigatório' })
    .min(1, 'Campo obrigatório')
    .max(1000, 'Limite de caracteres atingido'),
  createEventPriceSchema,
  tags: z
    .array(
      z.object({
        tagId: z.number(),
        label: z.string(),
      }),
    )
    .min(1, 'Escolha pelo menos 1 tag')
    .max(3, 'Escolha no máximo 3 tags'),
})
