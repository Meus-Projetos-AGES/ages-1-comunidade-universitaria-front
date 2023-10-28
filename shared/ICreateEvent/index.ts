import { z } from 'zod'
import { createEventSchema } from '../../utils/schemas/createEventSchema'

export type ICreateEvent = z.infer<typeof createEventSchema>
