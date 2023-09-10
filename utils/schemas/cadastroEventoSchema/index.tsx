import { z } from 'zod'

export const cadastroEventoSchema = z
    .object({
        eventName: z
            .string()
            .nonempty('Campo obrigatório')
            .trim()
            .max(250, 'Limite de caracteres atingido'),
        adress: z
            .string()
            .nonempty('Campo obrigatório')
            .trim()
            .max(250, 'Limite de caracteres atingido'),
        date: z
            .string()
            .nonempty('Campo obrigatório')
            .trim(),
        time: z
            .string()
            .nonempty('Campo obrigatório')
            .trim()
            .toLowerCase(),
        description: z
            .string()
            .nonempty('Campo obrigatório'),
        price: z
            .string()
            .nonempty('Campo obrigatório'),
        tags: z
            .string()
            .nonempty('Campo obrigatório'),
        spot: z
            .string()
            .nonempty('Campo obrigatório')




    })
