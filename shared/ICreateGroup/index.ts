import { z } from 'zod'
import { createGroupSchema } from '../../utils/schemas/createGroupSchema'

export type ICreateGroup = z.infer<typeof createGroupSchema>
