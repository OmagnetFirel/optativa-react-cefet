export const apenasDigitos = (valor: string): string => valor.replace(/\D/g, '');

export const formatarCPF = (valor: string): string => {
  const digitos = apenasDigitos(valor).slice(0, 11);
  return digitos
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};

export const formatarTelefone = (valor: string): string => {
  const digitos = apenasDigitos(valor).slice(0, 11);

  if (digitos.length <= 10) {
    return digitos
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  return digitos
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
};

export const rotularTurno = (valor: string): string => {
  const mapa: Record<string, string> = {
    manha: 'Manhã',
    tarde: 'Tarde',
    noite: 'Noite',
  };
  return mapa[valor] ?? valor;
};

export const rotularExperiencia = (valor: string): string => {
  return valor === 'sim' ? 'Sim' : valor === 'nao' ? 'Não' : valor;
};

export const rotularArea = (valor: string): string => {
  const mapa: Record<string, string> = {
    estudante: 'Estudante',
    professor: 'Professor',
    desenvolvedor: 'Desenvolvedor',
    outro: 'Outro',
  };
  return mapa[valor] ?? valor;
};
