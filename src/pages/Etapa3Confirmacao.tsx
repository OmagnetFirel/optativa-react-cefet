import { useEffect, useState } from 'react';
import { FaArrowLeft, FaCheck } from 'react-icons/fa6';
import { HiOutlineCheckCircle, HiOutlinePencilSquare } from 'react-icons/hi2';
import { LuPartyPopper } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';

import { Button } from '../components/Button';
import { StepCard } from '../components/StepCard';
import { useInscricao } from '../contexts/useInscricao';
import type { Inscricao } from '../types/inscricao';
import {
  rotularArea,
  rotularExperiencia,
  rotularTurno,
} from '../utils/formatters';

import styles from './Etapa3Confirmacao.module.css';

interface Resumo {
  rotulo: string;
  valor: string;
  etapaOrigem: 1 | 2;
}

export function Etapa3Confirmacao() {
  const navigate = useNavigate();
  const { dados, voltar, irParaEtapa, confirmar } = useInscricao();
  const [confirmada, setConfirmada] = useState(false);
  const [inscricaoFinal, setInscricaoFinal] = useState<Inscricao | null>(null);

  const possuiTudo = Boolean(
    dados.nomeCompleto &&
      dados.email &&
      dados.telefone &&
      dados.cpf &&
      dados.turno &&
      dados.experiencia &&
      dados.area,
  );

  useEffect(() => {
    if (!possuiTudo && !confirmada) {
      irParaEtapa(dados.nomeCompleto ? 2 : 1);
      navigate(dados.nomeCompleto ? '/etapa-2' : '/etapa-1', { replace: true });
    }
  }, [possuiTudo, confirmada, dados.nomeCompleto, irParaEtapa, navigate]);

  const aoVoltar = () => {
    voltar();
    navigate('/etapa-2');
  };

  const aoEditarEtapa = (etapa: 1 | 2) => {
    irParaEtapa(etapa);
    navigate(`/etapa-${etapa}`);
  };

  const aoConfirmar = () => {
    const inscricaoSalva = confirmar();
    setInscricaoFinal(inscricaoSalva);
    setConfirmada(true);
    console.log('[Inscrição confirmada]', inscricaoSalva);
  };

  const aoNovaInscricao = () => {
    setConfirmada(false);
    setInscricaoFinal(null);
    navigate('/etapa-1');
  };

  if (confirmada && inscricaoFinal) {
    return (
      <StepCard
        titulo="Inscrição confirmada!"
        subtitulo="Recebemos seus dados. Em breve você receberá um e-mail com mais informações."
        rodape={
          <>
            <span />
            <Button
              onClick={aoNovaInscricao}
              iconeEsquerda={<LuPartyPopper />}
            >
              Fazer nova inscrição
            </Button>
          </>
        }
      >
        <div className={styles.sucesso}>
          <div className={styles.iconeSucesso} aria-hidden>
            <HiOutlineCheckCircle size={36} />
          </div>
          <div>
            <p className={styles.sucessoTitulo}>
              Olá, <strong>{inscricaoFinal.nomeCompleto.split(' ')[0]}</strong>!
            </p>
            <p className={styles.sucessoTexto}>
              Sua inscrição no <strong>Curso de React para Iniciantes</strong>{' '}
              foi registrada com sucesso. Os dados completos foram exibidos no
              console do navegador.
            </p>
          </div>
        </div>
      </StepCard>
    );
  }

  if (!possuiTudo) {
    return null;
  }

  const resumoDadosPessoais: Resumo[] = [
    { rotulo: 'Nome completo', valor: dados.nomeCompleto!, etapaOrigem: 1 },
    { rotulo: 'E-mail', valor: dados.email!, etapaOrigem: 1 },
    { rotulo: 'Telefone', valor: dados.telefone!, etapaOrigem: 1 },
    { rotulo: 'CPF', valor: dados.cpf!, etapaOrigem: 1 },
  ];

  const resumoPreferencias: Resumo[] = [
    { rotulo: 'Turno preferido', valor: rotularTurno(dados.turno!), etapaOrigem: 2 },
    {
      rotulo: 'Possui experiência com programação?',
      valor: rotularExperiencia(dados.experiencia!),
      etapaOrigem: 2,
    },
    { rotulo: 'Área de atuação', valor: rotularArea(dados.area!), etapaOrigem: 2 },
  ];

  return (
    <StepCard
      titulo="Confirme seus dados"
      subtitulo="Revise as informações abaixo. Se algo estiver incorreto, volte para a etapa correspondente."
      rodape={
        <>
          <Button
            variante="secundaria"
            onClick={aoVoltar}
            iconeEsquerda={<FaArrowLeft />}
          >
            Voltar
          </Button>
          <Button onClick={aoConfirmar} iconeEsquerda={<FaCheck />}>
            Confirmar inscrição
          </Button>
        </>
      }
    >
      <div className={styles.secoes}>
        <SecaoResumo
          titulo="Dados do participante"
          itens={resumoDadosPessoais}
          onEditar={() => aoEditarEtapa(1)}
        />
        <SecaoResumo
          titulo="Preferências"
          itens={resumoPreferencias}
          onEditar={() => aoEditarEtapa(2)}
        />
      </div>
    </StepCard>
  );
}

interface SecaoResumoProps {
  titulo: string;
  itens: Resumo[];
  onEditar: () => void;
}

function SecaoResumo({ titulo, itens, onEditar }: SecaoResumoProps) {
  return (
    <section className={styles.secao}>
      <header className={styles.secaoCabecalho}>
        <h3 className={styles.secaoTitulo}>{titulo}</h3>
        <button type="button" className={styles.editar} onClick={onEditar}>
          <HiOutlinePencilSquare aria-hidden />
          <span>Editar</span>
        </button>
      </header>
      <dl className={styles.lista}>
        {itens.map((item) => (
          <div key={item.rotulo} className={styles.item}>
            <dt className={styles.itemRotulo}>{item.rotulo}</dt>
            <dd className={styles.itemValor}>{item.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
