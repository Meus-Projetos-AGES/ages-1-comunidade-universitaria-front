import { z } from 'zod'

export const createGroupSchema = z.object({
  image: z.string().nonempty('Campo obrigatório').trim(),
  name: z.string().nonempty('Campo obrigatório').trim(),
  description: z.string().nonempty('Campo obrigatório').trim(),
  community: z.string().nonempty('Campo obrigatório').trim(),
  type: z.string().nonempty('Campo obrigatório').trim(),
  tags: z
    .array(z.string())
    .nonempty('Selecione no minimo 1 e no máximo 3 tags'),
})
