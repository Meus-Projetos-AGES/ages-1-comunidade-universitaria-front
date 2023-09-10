import { z } from 'zod'
import { cadastroEventoSchema } from '../../utils/schemas/cadastroEventoSchema'

export type CadastroEvento = z.infer<typeof cadastroEventoSchema>
