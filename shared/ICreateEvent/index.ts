import { z } from 'zod'
import { createEventSchema } from '../../utils/schemas/createEventSchema'

export type ICreateEvent = z.infer<typeof createEventSchema>

export interface ICreateEventRequest {
  title: string
  description: string
  date: Date
  address: string
  spot: string
  price?: number
  photoURL: string
  tags: number[]
  creatorId: number
}
