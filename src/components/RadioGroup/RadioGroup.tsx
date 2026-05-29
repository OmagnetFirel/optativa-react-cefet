import type { ReactNode } from 'react';

import styles from './RadioGroup.module.css';

export interface OpcaoRadio<T extends string = string> {
  valor: T;
  rotulo: string;
  descricao?: string;
  icone?: ReactNode;
}

interface RadioGroupProps<T extends string = string> {
  label: string;
  name: string;
  opcoes: OpcaoRadio<T>[];
  valor?: T;
  onChange: (valor: T) => void;
  onBlur?: () => void;
  erro?: string;
  colunas?: 2 | 3 | 4;
}

export function RadioGroup<T extends string = string>({
  label,
  name,
  opcoes,
  valor,
  onChange,
  onBlur,
  erro,
  colunas = 3,
}: RadioGroupProps<T>) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{label}</legend>
      <div
        className={styles.grid}
        data-colunas={colunas}
        role="radiogroup"
        aria-invalid={Boolean(erro)}
      >
        {opcoes.map((opcao) => {
          const id = `${name}-${opcao.valor}`;
          const selecionado = valor === opcao.valor;
          return (
            <label
              key={opcao.valor}
              htmlFor={id}
              className={[
                styles.opcao,
                selecionado ? styles.opcaoSelecionada : '',
                erro ? styles.opcaoErro : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={opcao.valor}
                checked={selecionado}
                onChange={() => onChange(opcao.valor)}
                onBlur={onBlur}
                className={styles.radioOculto}
              />
              {opcao.icone && (
                <span className={styles.icone} aria-hidden>
                  {opcao.icone}
                </span>
              )}
              <span className={styles.rotulo}>{opcao.rotulo}</span>
              {opcao.descricao && (
                <span className={styles.descricao}>{opcao.descricao}</span>
              )}
            </label>
          );
        })}
      </div>
      {erro && (
        <span className={styles.mensagemErro} role="alert">
          {erro}
        </span>
      )}
    </fieldset>
  );
}
