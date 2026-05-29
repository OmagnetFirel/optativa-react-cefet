import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import { Stepper, type EtapaInfo } from '../Stepper';
import { useInscricao } from '../../contexts/useInscricao';

import styles from './Layout.module.css';

const ETAPAS: EtapaInfo[] = [
  { numero: 1, titulo: 'Dados', descricao: 'Informações pessoais' },
  { numero: 2, titulo: 'Preferências', descricao: 'Sobre você' },
  { numero: 3, titulo: 'Confirmação', descricao: 'Revisar e enviar' },
];

const ROTAS_POR_ETAPA: Record<number, string> = {
  1: '/etapa-1',
  2: '/etapa-2',
  3: '/etapa-3',
};

export function Layout() {
  const { etapa, irParaEtapa } = useInscricao();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const rotaEsperada = ROTAS_POR_ETAPA[etapa];
    if (rotaEsperada && location.pathname === '/') {
      navigate(rotaEsperada, { replace: true });
    }
  }, [etapa, location.pathname, navigate]);

  const aoSelecionarEtapa = (numero: number) => {
    irParaEtapa(numero as 1 | 2 | 3);
    navigate(`/etapa-${numero}`);
  };

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerConteudo}>
          <div className={styles.brand}>
            <span className={styles.brandIcone} aria-hidden>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="2" />
                <ellipse cx="12" cy="12" rx="10" ry="4" />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="4"
                  transform="rotate(60 12 12)"
                />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="4"
                  transform="rotate(-60 12 12)"
                />
              </svg>
            </span>
            <div>
              <p className={styles.brandTexto}>Inscrições · 2026</p>
              <h1 className={styles.brandTitulo}>
                Curso de React para Iniciantes
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.stepperBox}>
            <Stepper
              etapas={ETAPAS}
              atual={etapa}
              onSelecionarEtapa={aoSelecionarEtapa}
            />
          </div>

          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        <span>
          Feito com React, TypeScript, React Hook Form, Zod e muito{' '}
          <span aria-hidden>♥</span>
        </span>
      </footer>
    </div>
  );
}
