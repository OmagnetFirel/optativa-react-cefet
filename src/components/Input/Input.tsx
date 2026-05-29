import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';

import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  erro?: string;
  dica?: string;
  iconeEsquerda?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, erro, dica, iconeEsquerda, id, className, ...rest }, ref) => {
    const inputId = id ?? `input-${label.replace(/\s+/g, '-').toLowerCase()}`;

    return (
      <div className={styles.campo}>
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>

        <div
          className={[
            styles.wrapper,
            erro ? styles.wrapperErro : '',
            className ?? '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {iconeEsquerda && (
            <span className={styles.icone} aria-hidden>
              {iconeEsquerda}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            aria-invalid={Boolean(erro)}
            aria-describedby={erro ? `${inputId}-erro` : undefined}
            className={styles.input}
            {...rest}
          />
        </div>

        {erro ? (
          <span id={`${inputId}-erro`} className={styles.mensagemErro} role="alert">
            {erro}
          </span>
        ) : dica ? (
          <span className={styles.dica}>{dica}</span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
