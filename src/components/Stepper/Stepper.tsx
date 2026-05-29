import styles from './Stepper.module.css';

export interface EtapaInfo {
  numero: number;
  titulo: string;
  descricao?: string;
}

interface StepperProps {
  etapas: EtapaInfo[];
  atual: number;
  onSelecionarEtapa?: (numero: number) => void;
}

export function Stepper({ etapas, atual, onSelecionarEtapa }: StepperProps) {
  return (
    <ol className={styles.stepper} aria-label="Progresso da inscrição">
      {etapas.map((etapa, indice) => {
        const concluida = etapa.numero < atual;
        const ativa = etapa.numero === atual;
        const podeNavegar = onSelecionarEtapa && etapa.numero < atual;

        return (
          <li
            key={etapa.numero}
            className={[
              styles.etapa,
              ativa ? styles.etapaAtiva : '',
              concluida ? styles.etapaConcluida : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <button
              type="button"
              className={styles.botao}
              onClick={() => podeNavegar && onSelecionarEtapa?.(etapa.numero)}
              disabled={!podeNavegar}
              aria-current={ativa ? 'step' : undefined}
            >
              <span className={styles.indicador}>
                {concluida ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    aria-hidden
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  etapa.numero
                )}
              </span>
              <span className={styles.textos}>
                <span className={styles.titulo}>{etapa.titulo}</span>
                {etapa.descricao && (
                  <span className={styles.descricao}>{etapa.descricao}</span>
                )}
              </span>
            </button>
            {indice < etapas.length - 1 && (
              <span
                className={[
                  styles.linha,
                  concluida ? styles.linhaConcluida : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
