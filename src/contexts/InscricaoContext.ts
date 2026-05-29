import { createContext } from 'react';

import type {
  DadosParticipante,
  Inscricao,
  InscricaoParcial,
  Preferencias,
} from '../types/inscricao';

export type Etapa = 1 | 2 | 3;

export interface EstadoInscricao {
  etapa: Etapa;
  dados: InscricaoParcial;
  inscricoes: Inscricao[];
}

export interface InscricaoContextValue {
  etapa: Etapa;
  dados: InscricaoParcial;
  inscricoes: Inscricao[];
  salvarDados: (dados: DadosParticipante) => void;
  salvarPreferencias: (preferencias: Preferencias) => void;
  irParaEtapa: (etapa: Etapa) => void;
  avancar: () => void;
  voltar: () => void;
  confirmar: () => Inscricao;
  resetar: () => void;
}

export const InscricaoContext = createContext<InscricaoContextValue | null>(
  null,
);
