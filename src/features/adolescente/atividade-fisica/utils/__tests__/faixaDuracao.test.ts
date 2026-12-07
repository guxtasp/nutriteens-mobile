import { faixaDaDuracao, MINUTOS_DA_FAIXA, naFaixa, FAIXAS_DURACAO } from '../filtrosAtividade';

describe('faixaDaDuracao', () => {
  it.each([
    [5, 'ATE_20'],
    [20, 'ATE_20'],
    [21, 'DE_21_A_40'],
    [40, 'DE_21_A_40'],
    [41, 'MAIS_40'],
    [90, 'MAIS_40'],
  ])('%i min fica na faixa %s', (min, faixa) => {
    expect(faixaDaDuracao(min)).toBe(faixa);
  });

  it('o valor de cada faixa cai dentro da própria faixa (o chip continua marcado depois do toque)', () => {
    for (const { chave } of FAIXAS_DURACAO) {
      expect(naFaixa(MINUTOS_DA_FAIXA[chave], chave)).toBe(true);
      expect(faixaDaDuracao(MINUTOS_DA_FAIXA[chave])).toBe(chave);
    }
  });
});
