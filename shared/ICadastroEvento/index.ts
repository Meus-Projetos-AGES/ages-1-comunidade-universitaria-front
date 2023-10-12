import { z } from 'zod'
import { cadastroEventoSchema } from '../../utils/schemas/cadastroEventoSchema'

export type ICadastroEvento = z.infer<typeof cadastroEventoSchema>
