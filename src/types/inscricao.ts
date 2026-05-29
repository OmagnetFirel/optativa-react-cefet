export type Turno = 'manha' | 'tarde' | 'noite';

export type AreaAtuacao = 'estudante' | 'professor' | 'desenvolvedor' | 'outro';

export type PossuiExperiencia = 'sim' | 'nao';

export interface DadosParticipante {
  nomeCompleto: string;
  email: string;
  telefone: string;
  cpf: string;
}

export interface Preferencias {
  turno: Turno;
  experiencia: PossuiExperiencia;
  area: AreaAtuacao;
}

export interface Inscricao extends DadosParticipante, Preferencias {}

export type InscricaoParcial = Partial<Inscricao>;
