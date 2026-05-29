import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import {
  HiOutlineAcademicCap,
  HiOutlineCheckCircle,
  HiOutlineCodeBracket,
  HiOutlinePresentationChartLine,
  HiOutlineSparkles,
  HiOutlineXCircle,
} from 'react-icons/hi2';
import { LuMoon, LuSun, LuSunrise } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';

import { Button } from '../components/Button';
import { RadioGroup, type OpcaoRadio } from '../components/RadioGroup';
import { StepCard } from '../components/StepCard';
import { useInscricao } from '../contexts/useInscricao';
import {
  preferenciasSchema,
  type PreferenciasForm,
} from '../schemas/inscricao';
import type {
  AreaAtuacao,
  PossuiExperiencia,
  Turno,
} from '../types/inscricao';

const opcoesTurno: OpcaoRadio<Turno>[] = [
  {
    valor: 'manha',
    rotulo: 'Manhã',
    descricao: '08h às 12h',
    icone: <LuSunrise />,
  },
  {
    valor: 'tarde',
    rotulo: 'Tarde',
    descricao: '13h às 17h',
    icone: <LuSun />,
  },
  {
    valor: 'noite',
    rotulo: 'Noite',
    descricao: '19h às 22h',
    icone: <LuMoon />,
  },
];

const opcoesExperiencia: OpcaoRadio<PossuiExperiencia>[] = [
  {
    valor: 'sim',
    rotulo: 'Sim',
    descricao: 'Já programei antes',
    icone: <HiOutlineCheckCircle />,
  },
  {
    valor: 'nao',
    rotulo: 'Não',
    descricao: 'Estou começando agora',
    icone: <HiOutlineXCircle />,
  },
];

const opcoesArea: OpcaoRadio<AreaAtuacao>[] = [
  { valor: 'estudante', rotulo: 'Estudante', icone: <HiOutlineAcademicCap /> },
  {
    valor: 'professor',
    rotulo: 'Professor',
    icone: <HiOutlinePresentationChartLine />,
  },
  {
    valor: 'desenvolvedor',
    rotulo: 'Desenvolvedor',
    icone: <HiOutlineCodeBracket />,
  },
  { valor: 'outro', rotulo: 'Outro', icone: <HiOutlineSparkles /> },
];

export function Etapa2Preferencias() {
  const navigate = useNavigate();
  const { dados, salvarPreferencias, avancar, voltar, irParaEtapa } =
    useInscricao();

  const possuiDadosEtapa1 = Boolean(
    dados.nomeCompleto && dados.email && dados.telefone && dados.cpf,
  );

  useEffect(() => {
    if (!possuiDadosEtapa1) {
      irParaEtapa(1);
      navigate('/etapa-1', { replace: true });
    }
  }, [possuiDadosEtapa1, irParaEtapa, navigate]);

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PreferenciasForm>({
    resolver: zodResolver(preferenciasSchema),
    mode: 'onBlur',
    defaultValues: {
      turno: dados.turno,
      experiencia: dados.experiencia,
      area: dados.area,
    },
  });

  const aoEnviar = (valores: PreferenciasForm) => {
    salvarPreferencias(valores);
    avancar();
    navigate('/etapa-3');
  };

  const aoVoltar = () => {
    voltar();
    navigate('/etapa-1');
  };

  return (
    <StepCard
      titulo="Suas preferências"
      subtitulo="Conte-nos um pouco sobre você para personalizarmos sua experiência."
      rodape={
        <>
          <Button
            variante="secundaria"
            onClick={aoVoltar}
            iconeEsquerda={<FaArrowLeft />}
          >
            Voltar
          </Button>
          <Button
            type="submit"
            form="form-etapa-2"
            carregando={isSubmitting}
            iconeDireita={<FaArrowRight />}
          >
            Continuar
          </Button>
        </>
      }
    >
      <form
        id="form-etapa-2"
        onSubmit={handleSubmit(aoEnviar)}
        className="form-grid"
        noValidate
      >
        <Controller
          control={control}
          name="turno"
          render={({ field }) => (
            <RadioGroup<Turno>
              label="Turno preferido"
              name="turno"
              opcoes={opcoesTurno}
              valor={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              erro={errors.turno?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="experiencia"
          render={({ field }) => (
            <RadioGroup<PossuiExperiencia>
              label="Possui experiência com programação?"
              name="experiencia"
              opcoes={opcoesExperiencia}
              valor={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              erro={errors.experiencia?.message}
              colunas={2}
            />
          )}
        />

        <Controller
          control={control}
          name="area"
          render={({ field }) => (
            <RadioGroup<AreaAtuacao>
              label="Área de atuação"
              name="area"
              opcoes={opcoesArea}
              valor={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              erro={errors.area?.message}
              colunas={4}
            />
          )}
        />
      </form>
    </StepCard>
  );
}
