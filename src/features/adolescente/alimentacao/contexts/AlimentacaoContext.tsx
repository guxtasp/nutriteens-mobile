// src/features/adolescente/alimentacao/contexts/AlimentacaoContext.tsx
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Alimento, TipoRefeicao, registrarRefeicao } from '../services/alimentacaoService';
import type { FeedbackRefeicao } from '../utils/regraFeedbackRefeicao';
import type { TrocaSugerida } from '../../trocas/services/trocasService';
import { ItemCarrinhoAlimento } from '../types/alimentacao';
import { formatarDataISO } from '../../../../shared/utils/data';
import { useAuth } from '../../../../shared/contexts/AuthContext';
import { tocarSom } from '../../../../shared/audio/sons';
import { useOffline } from '../../../../shared/offline/OfflineContext';
import { ehErroDeRede } from '../../../../shared/offline/erroRede';

interface AlimentacaoContextValue {
  carrinho: ItemCarrinhoAlimento[];
  /** coloca no prato; se já estiver, não faz nada (receitas, alimento recém-cadastrado) */
  adicionarAoCarrinho: (alimento: Alimento) => void;
  /** toque na lista de busca: coloca no prato ou tira, se já estiver */
  alternarNoCarrinho: (alimento: Alimento) => void;
  removerDoCarrinho: (alimentoId: string) => void;
  limparCarrinho: () => void;
  registrarCarrinho: (tipo: TipoRefeicao) => Promise<ResultadoRegistro | null>;
  enviando: boolean;
  /** dia escolhido no calendário do carrinho (AAAA-MM-DD); null = hoje */
  diaRegistro: string | null;
  setDiaRegistro: (iso: string | null) => void;
}

/** Registro feito com internet: traz o feedback da refeição na hora. */
export type RegistroOnline = { offline?: false; quantidade: number; troca: TrocaSugerida | null } & FeedbackRefeicao;
/** Registro guardado no celular (sem internet): o feedback chega depois, na sincronização. */
export type RegistroOffline = { offline: true; quantidade: number };
export type ResultadoRegistro = RegistroOnline | RegistroOffline;

const AlimentacaoContext = createContext<AlimentacaoContextValue | undefined>(undefined);

export function AlimentacaoProvider({ children }: { children: ReactNode }) {
  const { userId } = useAuth();
  const { guardar } = useOffline();
  const [carrinho, setCarrinho] = useState<ItemCarrinhoAlimento[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [diaRegistro, setDiaRegistro] = useState<string | null>(null);

  // Registro de presença, sem quantidade (D11): cada alimento entra no prato uma vez só.
  const adicionarAoCarrinho = useCallback((alimento: Alimento) => {
    // o som fica fora do setCarrinho: o atualizador pode rodar mais de uma vez
    tocarSom('pop');
    setCarrinho((atual) =>
      atual.some((item) => item.alimento.id === alimento.id) ? atual : [...atual, { alimento, quantidade: 1 }]
    );
  }, []);

  // tocar de novo num alimento que já está no prato tira ele (sem precisar abrir a folha)
  const alternarNoCarrinho = useCallback(
    (alimento: Alimento) => {
      const jaEsta = carrinho.some((item) => item.alimento.id === alimento.id);
      if (jaEsta) {
        setCarrinho((atual) => atual.filter((item) => item.alimento.id !== alimento.id));
      } else {
        adicionarAoCarrinho(alimento);
      }
    },
    [carrinho, adicionarAoCarrinho]
  );

  const removerDoCarrinho = useCallback((alimentoId: string) => {
    setCarrinho((atual) => atual.filter((item) => item.alimento.id !== alimentoId));
  }, []);

  const limparCarrinho = useCallback(() => setCarrinho([]), []);

  const registrarCarrinho = useCallback(
    async (tipo: TipoRefeicao) => {
      if (carrinho.length === 0 || enviando || !userId) return null;
      setEnviando(true);
      const dataISO = diaRegistro ?? formatarDataISO(new Date());
      const horario = new Date().toTimeString().slice(0, 8);
      try {
        let resultado;
        try {
          resultado = await registrarRefeicao({ userId, dataISO, tipo, itens: carrinho, horario });
        } catch (erro) {
          if (!ehErroDeRede(erro)) throw erro;
          // sem internet: guarda a refeição no celular; o feedback sai na sincronização
          await guardar({ tipo: 'REFEICAO', payload: { dataISO, horario, tipoRefeicao: tipo, itens: carrinho } });
          const quantidade = carrinho.length;
          setCarrinho([]);
          setDiaRegistro(null);
          tocarSom('registro');
          return { offline: true as const, quantidade };
        }
        const quantidade = carrinho.length;
        setCarrinho([]);
        setDiaRegistro(null);
        tocarSom('registro');
        const { refeicaoId, ...feedback } = resultado;
        return { quantidade, ...feedback };
      } finally {
        setEnviando(false);
      }
    },
    [carrinho, enviando, userId, guardar, diaRegistro]
  );

  return (
    <AlimentacaoContext.Provider
      value={{
        carrinho,
        adicionarAoCarrinho,
        alternarNoCarrinho,
        removerDoCarrinho,
        limparCarrinho,
        registrarCarrinho,
        enviando,
        diaRegistro,
        setDiaRegistro,
      }}
    >
      {children}
    </AlimentacaoContext.Provider>
  );
}

export function useAlimentacao() {
  const ctx = useContext(AlimentacaoContext);
  if (!ctx) {
    throw new Error('useAlimentacao precisa ser usado dentro de <AlimentacaoProvider>');
  }
  return ctx;
}