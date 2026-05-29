import { useCallback, useEffect, useRef, useState } from 'react';

type Inicializador<T> = T | (() => T);

const lerDoStorage = <T,>(chave: string, inicial: Inicializador<T>): T => {
  if (typeof window === 'undefined') {
    return typeof inicial === 'function' ? (inicial as () => T)() : inicial;
  }

  try {
    const bruto = window.localStorage.getItem(chave);
    if (bruto === null) {
      return typeof inicial === 'function' ? (inicial as () => T)() : inicial;
    }
    return JSON.parse(bruto) as T;
  } catch (erro) {
    console.warn(`[useLocalStorage] Falha ao ler "${chave}":`, erro);
    return typeof inicial === 'function' ? (inicial as () => T)() : inicial;
  }
};

export function useLocalStorage<T>(chave: string, valorInicial: Inicializador<T>) {
  const [valor, setValor] = useState<T>(() => lerDoStorage(chave, valorInicial));

  const chaveRef = useRef(chave);
  useEffect(() => {
    chaveRef.current = chave;
  }, [chave]);

  useEffect(() => {
    try {
      window.localStorage.setItem(chaveRef.current, JSON.stringify(valor));
    } catch (erro) {
      console.warn(`[useLocalStorage] Falha ao gravar "${chaveRef.current}":`, erro);
    }
  }, [valor]);

  const limpar = useCallback(() => {
    try {
      window.localStorage.removeItem(chaveRef.current);
    } catch (erro) {
      console.warn(`[useLocalStorage] Falha ao remover "${chaveRef.current}":`, erro);
    }
  }, []);

  return [valor, setValor, limpar] as const;
}
