import { refeicaoSugeridaPorHora } from '../horarioRefeicao';

describe('refeicaoSugeridaPorHora', () => {
  it.each([
    [5, 'CAFE_DA_MANHA'],
    [9, 'CAFE_DA_MANHA'],
    [10, 'LANCHE_MANHA'],
    [12, 'ALMOCO'],
    [14, 'ALMOCO'],
    [15, 'LANCHE_TARDE'],
    [18, 'JANTAR'],
    [20, 'JANTAR'],
    [21, 'CEIA'],
    [0, 'CEIA'],
    [4, 'CEIA'],
  ])('às %ih sugere %s', (hora, esperado) => {
    expect(refeicaoSugeridaPorHora(hora)).toBe(esperado);
  });

  it('aceita hora fora de 0–23 sem quebrar', () => {
    expect(refeicaoSugeridaPorHora(36)).toBe('ALMOCO');
    expect(refeicaoSugeridaPorHora(-1)).toBe('CEIA');
  });
});
