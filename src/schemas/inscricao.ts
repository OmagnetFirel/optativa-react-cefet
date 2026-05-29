import { z } from 'zod';

const apenasNumeros = (valor: string) => valor.replace(/\D/g, '');

export const dadosParticipanteSchema = z.object({
  nomeCompleto: z
    .string()
    .trim()
    .min(5, 'O nome completo deve ter pelo menos 5 caracteres.'),
  email: z.email('Informe um e-mail válido.').trim().min(1, 'O e-mail é obrigatório.'),
  telefone: z
    .string()
    .trim()
    .min(1, 'O telefone é obrigatório.')
    .refine((valor) => apenasNumeros(valor).length >= 10, {
      message: 'Informe um telefone válido (mínimo 10 dígitos).',
    }),
  cpf: z
    .string()
    .trim()
    .min(1, 'O CPF é obrigatório.')
    .refine((valor) => apenasNumeros(valor).length === 11, {
      message: 'O CPF deve conter 11 dígitos.',
    }),
});

export const preferenciasSchema = z.object({
  turno: z.enum(['manha', 'tarde', 'noite'], {
    message: 'Selecione um turno preferido.',
  }),
  experiencia: z.enum(['sim', 'nao'], {
    message: 'Informe se possui experiência com programação.',
  }),
  area: z.enum(['estudante', 'professor', 'desenvolvedor', 'outro'], {
    message: 'Selecione uma área de atuação.',
  }),
});

export const inscricaoCompletaSchema = dadosParticipanteSchema.extend(
  preferenciasSchema.shape,
);

export type DadosParticipanteForm = z.infer<typeof dadosParticipanteSchema>;
export type PreferenciasForm = z.infer<typeof preferenciasSchema>;
export type InscricaoCompletaForm = z.infer<typeof inscricaoCompletaSchema>;
