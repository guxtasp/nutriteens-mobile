// src/features/adolescente/alimentacao/utils/horarioRefeicao.ts
//
// Qual refeição faz mais sentido registrar agora, pela hora do celular.
// Por que existe: a lista de refeições sempre vinha na mesma ordem e sem destaque, e a pessoa
// precisava ler as seis para achar a sua (avaliação heurística, H7: eficiência de uso).
// É só um destaque "Agora": todas continuam tocáveis, porque quem come o almoço às 15h
// ou registra o jantar de ontem precisa escolher outra.
import type { TipoRefeicao } from '../services/alimentacaoService';

/** Faixas de hora (início inclusivo, 0–23). A ceia cobre a madrugada. */
const FAIXAS: { tipo: TipoRefeicao; inicio: number; fim: number }[] = [
  { tipo: 'CAFE_DA_MANHA', inicio: 5, fim: 9 },
  { tipo: 'LANCHE_MANHA', inicio: 10, fim: 11 },
  { tipo: 'ALMOCO', inicio: 12, fim: 14 },
  { tipo: 'LANCHE_TARDE', inicio: 15, fim: 17 },
  { tipo: 'JANTAR', inicio: 18, fim: 20 },
];

export function refeicaoSugeridaPorHora(hora: number): TipoRefeicao {
  const h = ((Math.floor(hora) % 24) + 24) % 24;
  const faixa = FAIXAS.find((f) => h >= f.inicio && h <= f.fim);
  return faixa ? faixa.tipo : 'CEIA';
}
