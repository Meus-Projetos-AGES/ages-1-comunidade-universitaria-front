import { z } from 'zod'
import { interestsSchema } from '../../utils/schemas/interestsSchema'

export type IInterests = z.infer<typeof interestsSchema>
