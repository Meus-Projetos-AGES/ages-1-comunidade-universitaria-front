import { z } from 'zod'

export const createGroupSchema = z.object({
    groupName: z
        .string()
        .nonempty('Coloque um nome para seu grupo')
        .trim()
        .max(250, 'Limite de caracteres atingido'),
    description: z
        .string()
        .nonempty('Coloque uma descrição para seu grupo')
        .trim(),
    community: z.string().nonempty('Coloque uma comunidade. Ex: PUC-RS').trim(),
    tags: z.string().nonempty('Coloque pelo menos uma tag no seu grupo').trim(),
    groupType: z.string().nonempty('Coloque um tipo para seu grupo').trim(),
})
