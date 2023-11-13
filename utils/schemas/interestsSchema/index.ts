import { z } from 'zod'

export const interestsSchema = z.object({
  tags: z
    .array(
      z.object({
        tagId: z.number(),
        label: z.string(),
      }),
    )
    .min(1, 'Escolha pelo menos 1 tag'),
})
