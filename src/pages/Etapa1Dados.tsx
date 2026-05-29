import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FaArrowRight } from 'react-icons/fa6';
import {
  HiOutlineEnvelope,
  HiOutlineIdentification,
  HiOutlinePhone,
  HiOutlineUser,
} from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';

import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { StepCard } from '../components/StepCard';
import { useInscricao } from '../contexts/useInscricao';
import {
  dadosParticipanteSchema,
  type DadosParticipanteForm,
} from '../schemas/inscricao';
import { apenasDigitos, formatarCPF, formatarTelefone } from '../utils/formatters';

export function Etapa1Dados() {
  const navigate = useNavigate();
  const { dados, inscricoes, salvarDados, avancar } = useInscricao();
  const primeiroCampoRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosParticipanteForm>({
    resolver: zodResolver(dadosParticipanteSchema),
    mode: 'onBlur',
    defaultValues: {
      nomeCompleto: dados.nomeCompleto ?? '',
      email: dados.email ?? '',
      telefone: dados.telefone ?? '',
      cpf: dados.cpf ?? '',
    },
  });

  useEffect(() => {
    primeiroCampoRef.current?.focus();
  }, []);

  const aoEnviar = (valores: DadosParticipanteForm) => {
    const cpfDigitado = apenasDigitos(valores.cpf);
    const cpfJaCadastrado = inscricoes.some(
      (inscricao) => apenasDigitos(inscricao.cpf) === cpfDigitado,
    );

    if (cpfJaCadastrado) {
      setError(
        'cpf',
        {
          type: 'duplicate',
          message: 'Este CPF já possui uma inscrição cadastrada.',
        },
        { shouldFocus: true },
      );
      return;
    }

    salvarDados(valores);
    avancar();
    navigate('/etapa-2');
  };

  const { ref: refNome, ...restNome } = register('nomeCompleto');

  return (
    <StepCard
      titulo="Dados do participante"
      subtitulo="Informe seus dados pessoais para iniciar a inscrição no curso."
      rodape={
        <>
          <span />
          <Button
            type="submit"
            form="form-etapa-1"
            carregando={isSubmitting}
            iconeDireita={<FaArrowRight />}
          >
            Continuar
          </Button>
        </>
      }
    >
      <form
        id="form-etapa-1"
        onSubmit={handleSubmit(aoEnviar)}
        className="form-grid"
        noValidate
      >
        <Input
          label="Nome completo"
          placeholder="Ex.: Maria da Silva"
          autoComplete="name"
          iconeEsquerda={<HiOutlineUser />}
          erro={errors.nomeCompleto?.message}
          {...restNome}
          ref={(el) => {
            refNome(el);
            primeiroCampoRef.current = el;
          }}
        />

        <Input
          label="E-mail"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          iconeEsquerda={<HiOutlineEnvelope />}
          erro={errors.email?.message}
          {...register('email')}
        />

        <Controller
          control={control}
          name="telefone"
          render={({ field }) => (
            <Input
              label="Telefone"
              placeholder="(11) 99999-9999"
              autoComplete="tel"
              inputMode="tel"
              iconeEsquerda={<HiOutlinePhone />}
              value={field.value ?? ''}
              onBlur={field.onBlur}
              onChange={(evento) =>
                field.onChange(formatarTelefone(evento.target.value))
              }
              erro={errors.telefone?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="cpf"
          render={({ field }) => (
            <Input
              label="CPF"
              placeholder="000.000.000-00"
              inputMode="numeric"
              iconeEsquerda={<HiOutlineIdentification />}
              value={field.value ?? ''}
              onBlur={field.onBlur}
              onChange={(evento) =>
                field.onChange(formatarCPF(evento.target.value))
              }
              dica="Apenas os 11 dígitos são considerados na validação."
              erro={errors.cpf?.message}
            />
          )}
        />
      </form>
    </StepCard>
  );
}
