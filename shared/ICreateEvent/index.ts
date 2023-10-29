import { z } from 'zod'
import { createEventSchema } from '../../utils/schemas/createEventSchema'

export type ICreateEvent = z.infer<typeof createEventSchema>

export interface ICreateEventRequest {
  title: string
  description: string
  date: string
  address: string
  spot: string
  photoURL: string
  tags: number[]
  creatorId: number
}
