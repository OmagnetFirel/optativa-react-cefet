import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { useLocalStorage } from '../hooks/useLocalStorage';
import type {
  DadosParticipante,
  Inscricao,
  Preferencias,
} from '../types/inscricao';

import {
  InscricaoContext,
  type EstadoInscricao,
  type Etapa,
  type InscricaoContextValue,
} from './InscricaoContext';

type AcaoInscricao =
  | { tipo: 'SALVAR_DADOS'; payload: DadosParticipante }
  | { tipo: 'SALVAR_PREFERENCIAS'; payload: Preferencias }
  | { tipo: 'IR_PARA_ETAPA'; payload: Etapa }
  | { tipo: 'AVANCAR' }
  | { tipo: 'VOLTAR' }
  | { tipo: 'CONFIRMAR' }
  | { tipo: 'RESETAR' };

const ESTADO_INICIAL: EstadoInscricao = {
  etapa: 1,
  dados: {},
  inscricoes: [],
};

const CHAVE_STORAGE = '@curso-react:inscricao';

const reducer = (
  estado: EstadoInscricao,
  acao: AcaoInscricao,
): EstadoInscricao => {
  switch (acao.tipo) {
    case 'SALVAR_DADOS':
      return {
        ...estado,
        dados: { ...estado.dados, ...acao.payload },
      };
    case 'SALVAR_PREFERENCIAS':
      return {
        ...estado,
        dados: { ...estado.dados, ...acao.payload },
      };
    case 'IR_PARA_ETAPA':
      return { ...estado, etapa: acao.payload };
    case 'AVANCAR':
      return {
        ...estado,
        etapa: Math.min(3, estado.etapa + 1) as Etapa,
      };
    case 'VOLTAR':
      return {
        ...estado,
        etapa: Math.max(1, estado.etapa - 1) as Etapa,
      };
    case 'CONFIRMAR': {
      const dadosCompletos = estado.dados as Inscricao;
      return {
        etapa: 1,
        dados: {},
        inscricoes: [...estado.inscricoes, dadosCompletos],
      };
    }
    case 'RESETAR':
      return { ...ESTADO_INICIAL, inscricoes: estado.inscricoes };
    default:
      return estado;
  }
};

interface InscricaoProviderProps {
  children: ReactNode;
}

export function InscricaoProvider({ children }: InscricaoProviderProps) {
  const [estadoPersistido, setEstadoPersistido, limparPersistido] =
    useLocalStorage<EstadoInscricao>(CHAVE_STORAGE, ESTADO_INICIAL);

  const [estado, dispatch] = useReducer(reducer, estadoPersistido);

  useEffect(() => {
    setEstadoPersistido(estado);
  }, [estado, setEstadoPersistido]);

  const salvarDados = useCallback((dados: DadosParticipante) => {
    dispatch({ tipo: 'SALVAR_DADOS', payload: dados });
  }, []);

  const salvarPreferencias = useCallback((preferencias: Preferencias) => {
    dispatch({ tipo: 'SALVAR_PREFERENCIAS', payload: preferencias });
  }, []);

  const irParaEtapa = useCallback((etapa: Etapa) => {
    dispatch({ tipo: 'IR_PARA_ETAPA', payload: etapa });
  }, []);

  const avancar = useCallback(() => {
    dispatch({ tipo: 'AVANCAR' });
  }, []);

  const voltar = useCallback(() => {
    dispatch({ tipo: 'VOLTAR' });
  }, []);

  const confirmar = useCallback((): Inscricao => {
    const inscricaoFinal = estado.dados as Inscricao;
    dispatch({ tipo: 'CONFIRMAR' });
    return inscricaoFinal;
  }, [estado.dados]);

  const resetar = useCallback(() => {
    dispatch({ tipo: 'RESETAR' });
    limparPersistido();
  }, [limparPersistido]);

  const valor = useMemo<InscricaoContextValue>(
    () => ({
      etapa: estado.etapa,
      dados: estado.dados,
      inscricoes: estado.inscricoes,
      salvarDados,
      salvarPreferencias,
      irParaEtapa,
      avancar,
      voltar,
      confirmar,
      resetar,
    }),
    [
      estado.etapa,
      estado.dados,
      estado.inscricoes,
      salvarDados,
      salvarPreferencias,
      irParaEtapa,
      avancar,
      voltar,
      confirmar,
      resetar,
    ],
  );

  return (
    <InscricaoContext.Provider value={valor}>
      {children}
    </InscricaoContext.Provider>
  );
}
