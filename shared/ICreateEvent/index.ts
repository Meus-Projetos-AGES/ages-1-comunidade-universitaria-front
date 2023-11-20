import { ImagePickerAsset } from 'expo-image-picker'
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
  eventImage: ImagePickerAsset
  tags: number[]
  creatorId: number
}
