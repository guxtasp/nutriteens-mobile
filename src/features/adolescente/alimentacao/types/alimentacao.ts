import type { Alimento } from '../services/alimentacaoService';

export type ItemCarrinhoAlimento = {
  alimento: Alimento;
  /**
   * Sempre 1. O registro é de presença ("comeu" ou "não comeu"), sem quantidade: um número sem
   * unidade de referência (colher? prato?) não dizia nada e ainda pesava em dobro no retorno
   * da refeição (ver DECISOES_AVALIACAO_UX.md, D11). O campo continua porque a coluna
   * refeicao_alimentos.quantidade existe no banco.
   */
  quantidade: 1;
};