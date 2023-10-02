import { z } from 'zod'

export const signUpSchema = z
    .object({
        fullName: z.string().nonempty('Campo obrigatório').trim(),
        name: z
            .string()
            .nonempty('Campo obrigatório')
            .min(3, 'Nome inválido')
            .trim(),
        lastName: z.string().nonempty('Campo obrigatório').trim(),
        college: z.string().nonempty('Campo obrigatório').trim(),
        email: z
            .string()
            .nonempty('Campo obrigatório')
            .email('E-mail inválido')
            .trim()
            .toLowerCase(),
        password: z
            .string()
            .nonempty('Campo obrigatório')
            .min(6, 'Sua senha deve ter pelo menos 6 caracteres'),
        confirmPassword: z.string().nonempty('Campo obrigatório'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'As senha não conferem',
        path: ['confirmPassword'],
    })
