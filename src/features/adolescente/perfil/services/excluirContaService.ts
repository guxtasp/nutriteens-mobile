// src/features/adolescente/perfil/services/excluirContaService.ts
//
// "Apagar meus dados": o app só pede; quem apaga é a Edge Function excluir-conta (precisa da
// service_role, que nunca entra no app). Exclusão nunca entra na fila offline.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../../../../lib/supabase';
import { limparCacheLocal } from '../../../../shared/offline/cacheLocal';
import { useRecompensasStore } from '../../recompensas/store/recompensasStore';
import { chavesLocaisDaConta, type DetalheFalhaExclusao } from '../utils/exclusaoConta';

export type ResultadoExclusao = {
  /** código curto do registro anônimo da exclusão (null se a conta já estava sem dados) */
  codigo: string | null;
};

export async function excluirMinhaConta(): Promise<ResultadoExclusao> {
  const { data, error } = await supabase.functions.invoke<{ codigo?: string | null }>('excluir-conta', {
    method: 'POST',
  });
  if (error) throw await comDetalhe(error);
  return { codigo: typeof data?.codigo === 'string' ? data.codigo : null };
}

/**
 * Quando a função responde com erro (FunctionsHttpError), o corpo traz a etapa e o código do banco;
 * o supabase-js guarda a resposta em `context`. Anexa isso ao erro como `detalhe` para o log.
 */
async function comDetalhe(error: unknown): Promise<unknown> {
  const e = error as { context?: { status?: number; clone?: () => { json: () => Promise<unknown> } } } & Record<string, unknown>;
  const resposta = e?.context;
  if (!resposta || typeof resposta.clone !== 'function') return error;
  const detalhe: DetalheFalhaExclusao = { status: resposta.status ?? null };
  try {
    const corpo = (await resposta.clone().json()) as { erro?: string; codigo?: string; mensagem?: string };
    detalhe.etapa = corpo?.erro ?? null;
    detalhe.codigo = corpo?.codigo ?? null;
    detalhe.mensagem = corpo?.mensagem ?? null;
  } catch {
    // corpo não era JSON (ex.: 404 da plataforma): fica só o status
  }
  return Object.assign(e, { detalhe });
}

/**
 * Logo depois de apagar: tira do aparelho a fila offline, o cache e as marcas locais da conta,
 * e zera o estado em memória. Melhor-esforço: falhar aqui não pode travar a tela de "pronto".
 */
export async function limparDadosLocaisDaConta(userId: string): Promise<void> {
  try {
    const chaves = await AsyncStorage.getAllKeys();
    const daConta = chavesLocaisDaConta(chaves, userId);
    if (daConta.length > 0) await AsyncStorage.multiRemove(daConta);
  } catch {
    // segue: o cache tem a sua própria limpeza abaixo
  }
  await limparCacheLocal();
  useRecompensasStore.setState({ fila: [], vistas: [], pausas: [] });
}

/**
 * Encerra a sessão só no aparelho: o login já não existe no servidor, então o signOut global
 * falharia. O SIGNED_OUT faz o RootNavigator voltar ao Onboarding e cancela os lembretes.
 */
export async function encerrarSessaoLocal(userId: string | null): Promise<void> {
  if (userId) await limparDadosLocaisDaConta(userId);
  await supabase.auth.signOut({ scope: 'local' });
}
