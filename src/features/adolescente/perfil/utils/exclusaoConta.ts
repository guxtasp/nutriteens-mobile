// src/features/adolescente/perfil/utils/exclusaoConta.ts
//
// Regras puras do "Apagar meus dados": que erro mostrar e quais cópias locais apagar depois.
import { ehErroDeRede } from '../../../../shared/offline/erroRede';

export type TipoErroExclusao = 'rede' | 'outro';

/**
 * O supabase.functions.invoke embrulha a falha de rede num FunctionsFetchError ("Failed to send a
 * request to the Edge Function"), cuja mensagem não bate com os padrões de ehErroDeRede; a causa
 * original fica em `context`. Exclusão nunca vai para a fila offline: sem rede, só avisamos.
 */
export function classificarErroExclusao(erro: unknown): TipoErroExclusao {
  if (!erro || typeof erro !== 'object') return ehErroDeRede(erro) ? 'rede' : 'outro';
  const e = erro as { name?: unknown; context?: unknown };
  if (e.name === 'FunctionsFetchError') return 'rede';
  if (ehErroDeRede(erro) || ehErroDeRede(e.context)) return 'rede';
  return 'outro';
}

/** O que a Edge Function contou sobre a falha (sem dado pessoal: ela tira ids da mensagem). */
export type DetalheFalhaExclusao = {
  /** status HTTP; 404 = função não publicada */
  status?: number | null;
  /** etapa da função: papel, dados, arquivos, remover_arquivos, login, nao_autenticado... */
  etapa?: string | null;
  /** código do Postgres/Auth (ex.: 42883 = função do banco não existe) */
  codigo?: string | null;
  mensagem?: string | null;
};

/** Linha curta para o log do app (nunca vai para a tela): "status 500 · etapa dados · 42883 · ...". */
export function descreverFalhaExclusao(d: DetalheFalhaExclusao): string {
  const partes = [
    d.status ? `status ${d.status}` : null,
    d.etapa ? `etapa ${d.etapa}` : null,
    d.codigo ? String(d.codigo) : null,
    d.mensagem ? String(d.mensagem).slice(0, 200) : null,
  ].filter(Boolean);
  return partes.length > 0 ? partes.join(' · ') : 'sem detalhe';
}

/** Prefixos de cópias locais que não levam o id no nome, mas são do usuário logado. */
const PREFIXOS_DO_USUARIO = ['nt:cache:'];

/**
 * Chaves do AsyncStorage para apagar depois da exclusão: as que levam o id do usuário (fila
 * offline, lembretes, marcas de "já vi", despensa...) e o cache local. Preferências do aparelho
 * (som, acessibilidade) e a sessão do Supabase ficam: a sessão sai pelo signOut.
 */
export function chavesLocaisDaConta(chaves: readonly string[], userId: string): string[] {
  if (!userId) return [];
  return chaves.filter((c) => c.includes(userId) || PREFIXOS_DO_USUARIO.some((p) => c.startsWith(p)));
}
