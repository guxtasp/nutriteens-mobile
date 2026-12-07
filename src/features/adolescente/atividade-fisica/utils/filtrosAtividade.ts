// src/features/adolescente/atividade-fisica/utils/filtrosAtividade.ts
// Filtro e ordem do catálogo de atividades. O catálogo (tabela `atividades`) só
// tem nome e duração padrão, então o filtro é por duração.

export type FaixaDuracao = 'ATE_20' | 'DE_21_A_40' | 'MAIS_40';
export type OrdemAtividade = 'NOME' | 'MAIS_CURTAS' | 'MAIS_LONGAS';

export const FAIXAS_DURACAO: { chave: FaixaDuracao; label: string }[] = [
  { chave: 'ATE_20', label: 'Até 20 min' },
  { chave: 'DE_21_A_40', label: '21 a 40 min' },
  { chave: 'MAIS_40', label: 'Mais de 40 min' },
];

export const ORDENS_ATIVIDADE: { chave: OrdemAtividade; label: string }[] = [
  { chave: 'NOME', label: 'A–Z' },
  { chave: 'MAIS_CURTAS', label: 'Mais curtas' },
  { chave: 'MAIS_LONGAS', label: 'Mais longas' },
];

export type FiltroAtividade = { faixa: FaixaDuracao | null; ordem: OrdemAtividade };

export const FILTRO_ATIVIDADE_VAZIO: FiltroAtividade = { faixa: null, ordem: 'NOME' };

export function naFaixa(minutos: number, faixa: FaixaDuracao): boolean {
  if (faixa === 'ATE_20') return minutos <= 20;
  if (faixa === 'DE_21_A_40') return minutos > 20 && minutos <= 40;
  return minutos > 40;
}

export function filtrarEOrdenarAtividades<T extends { nome: string; duracao_padrao_min: number }>(
  lista: T[],
  filtro: FiltroAtividade
): T[] {
  const filtradas = filtro.faixa ? lista.filter((a) => naFaixa(a.duracao_padrao_min, filtro.faixa!)) : [...lista];
  const porNome = (a: T, b: T) => a.nome.localeCompare(b.nome, 'pt-BR');
  if (filtro.ordem === 'MAIS_CURTAS') return filtradas.sort((a, b) => a.duracao_padrao_min - b.duracao_padrao_min || porNome(a, b));
  if (filtro.ordem === 'MAIS_LONGAS') return filtradas.sort((a, b) => b.duracao_padrao_min - a.duracao_padrao_min || porNome(a, b));
  return filtradas.sort(porNome);
}

/**
 * Tempo escolhido no carrinho por faixa, não por minuto exato (avaliação UX, D12): adolescente
 * raramente sabe quantos minutos jogou, e antes a atividade entrava sempre com a duração padrão
 * do catálogo, sem como mudar. As faixas são as mesmas do filtro da busca.
 * O retorno da atividade soma minutos, então cada faixa vira um valor representativo.
 * PENDENTE DE REVISÃO NUTRICIONAL: os valores 15, 30 e 50.
 */
export const MINUTOS_DA_FAIXA: Record<FaixaDuracao, number> = {
  ATE_20: 15,
  DE_21_A_40: 30,
  MAIS_40: 50,
};

/** rótulos curtos: os três cabem lado a lado no cartão do carrinho */
export const ROTULO_CURTO_FAIXA: Record<FaixaDuracao, string> = {
  ATE_20: 'Até 20 min',
  DE_21_A_40: '21 a 40 min',
  MAIS_40: '+ de 40 min',
};

export function faixaDaDuracao(minutos: number): FaixaDuracao {
  if (naFaixa(minutos, 'ATE_20')) return 'ATE_20';
  if (naFaixa(minutos, 'DE_21_A_40')) return 'DE_21_A_40';
  return 'MAIS_40';
}

export function filtroAtividadeAtivo(f: FiltroAtividade): boolean {
  return f.faixa !== null || f.ordem !== 'NOME';
}
