import type { ReactNode } from 'react';

import styles from './StepCard.module.css';

interface StepCardProps {
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
  rodape?: ReactNode;
}

export function StepCard({ titulo, subtitulo, children, rodape }: StepCardProps) {
  return (
    <section className={styles.card}>
      <header className={styles.cabecalho}>
        <h2 className={styles.titulo}>{titulo}</h2>
        {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
      </header>
      <div className={styles.conteudo}>{children}</div>
      {rodape && <footer className={styles.rodape}>{rodape}</footer>}
    </section>
  );
}
