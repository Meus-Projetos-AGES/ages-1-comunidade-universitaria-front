import { z } from 'zod'

export const createGroupSchema = z.object({
    groupImage: z.string().nonempty('Campo obrigatório').trim(),
    groupName: z.string().nonempty('Campo obrigatório').trim(),
    groupDescription: z.string().nonempty('Campo obrigatório').trim(),
    groupCommunity: z.string().nonempty('Campo obrigatório').trim(),
    groupType: z.string().nonempty('Campo obrigatório').trim(),
    groupTags: z
        .array(z.string())
        .nonempty('Selecione no minimo 1 e no máximo 3 tags'),
})
