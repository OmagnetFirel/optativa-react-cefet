import { useContext } from 'react';

import {
  InscricaoContext,
  type InscricaoContextValue,
} from './InscricaoContext';

export function useInscricao(): InscricaoContextValue {
  const contexto = useContext(InscricaoContext);
  if (!contexto) {
    throw new Error('useInscricao deve ser usado dentro de um InscricaoProvider.');
  }
  return contexto;
}
