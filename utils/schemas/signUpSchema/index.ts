import { z } from 'zod'

export const signUpSchema = z
  .object({
    firstName: z
      .string({ required_error: 'Campo obrigatório' })
      .min(3, 'Nome inválido'),
    lastName: z
      .string({ required_error: 'Campo obrigatório' })
      .min(1, 'Campo obrigatório'),
    communities: z.number({
      required_error: 'Campo obrigatório',
      invalid_type_error: 'Campo obrigatório',
    }),
    userName: z
      .string({ required_error: 'Campo obrigatório' })
      .min(1, 'Campo obrigatório'),
    email: z
      .string({ required_error: 'Campo obrigatório' })
      .email('E-mail inválido')
      .toLowerCase(),
    password: z
      .string({ required_error: 'Campo obrigatório' })
      .min(6, 'Sua senha deve ter pelo menos 6 caracteres'),
    confirmPassword: z.string({ required_error: 'Campo obrigatório' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senha não conferem',
    path: ['confirmPassword'],
  })
