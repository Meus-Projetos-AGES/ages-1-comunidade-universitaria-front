import { z } from 'zod'
import { signUpSchema } from '../../utils/schemas/signUpSchema'

export type ISignUp = z.infer<typeof signUpSchema>
