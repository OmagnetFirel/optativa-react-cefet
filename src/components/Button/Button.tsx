import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

import styles from './Button.module.css';

type Variante = 'primaria' | 'secundaria' | 'fantasma';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  carregando?: boolean;
  iconeEsquerda?: ReactNode;
  iconeDireita?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variante = 'primaria',
      carregando = false,
      iconeEsquerda,
      iconeDireita,
      children,
      className,
      disabled,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={[styles.botao, styles[variante], className ?? '']
          .filter(Boolean)
          .join(' ')}
        disabled={disabled || carregando}
        {...rest}
      >
        {carregando ? (
          <span className={styles.spinner} aria-hidden />
        ) : (
          iconeEsquerda && <span className={styles.icone}>{iconeEsquerda}</span>
        )}
        <span>{children}</span>
        {iconeDireita && !carregando && (
          <span className={styles.icone}>{iconeDireita}</span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
