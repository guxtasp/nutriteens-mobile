import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ItemCarrinho } from '../../atividade-fisica/types/atividadeFisica';
import { horarioAgora, registrarAtividades } from '../services/atividadeService';
import { formatarDataISO } from '../../../../shared/utils/data';
import { useAuth } from '../../../../shared/contexts/AuthContext';
import { useOffline } from '../../../../shared/offline/OfflineContext';

const MAX_BUSCAS_RECENTES = 5;

interface AtividadeFisicaContextValue {
  carrinho: ItemCarrinho[];
  adicionarAoCarrinho: (nome: string, duracaoMinutos: number) => void;
  removerDoCarrinho: (idLocal: string) => void;
  /** a pessoa escolhe quanto tempo fez (por faixa) em vez de ficar com a duração padrão do catálogo */
  mudarDuracao: (idLocal: string, duracaoMinutos: number) => void;
  limparCarrinho: () => void;
  buscasRecentes: string[];
  registrarBuscaRecente: (termo: string) => void;
  registrarCarrinho: () => Promise<number>;
  enviando: boolean;
  /** dia escolhido no calendário do carrinho (AAAA-MM-DD); null = hoje */
  diaRegistro: string | null;
  setDiaRegistro: (iso: string | null) => void;
}

const AtividadeFisicaContext = createContext<AtividadeFisicaContextValue | undefined>(undefined);

export function AtividadeFisicaProvider({ children }: { children: ReactNode }) {
  const { userId } = useAuth();
  const { executarOuGuardar } = useOffline();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [buscasRecentes, setBuscasRecentes] = useState<string[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [diaRegistro, setDiaRegistro] = useState<string | null>(null);

  const adicionarAoCarrinho = useCallback((nome: string, duracaoMinutos: number) => {
    const novoItem: ItemCarrinho = {
      idLocal: `${Date.now()}-${Math.random()}`,
      nomeAtividade: nome,
      duracaoMinutos,
      horarioRegistro: horarioAgora(),
    };
    setCarrinho((atual) => [...atual, novoItem]);
  }, []);

  const removerDoCarrinho = useCallback((idLocal: string) => {
    setCarrinho((atual) => atual.filter((item) => item.idLocal !== idLocal));
  }, []);

  const mudarDuracao = useCallback((idLocal: string, duracaoMinutos: number) => {
    setCarrinho((atual) => atual.map((item) => (item.idLocal === idLocal ? { ...item, duracaoMinutos } : item)));
  }, []);

  const limparCarrinho = useCallback(() => setCarrinho([]), []);

  const registrarBuscaRecente = useCallback((termo: string) => {
    const termoLimpo = termo.trim();
    if (!termoLimpo) return;
    setBuscasRecentes((atual) => {
      const semDuplicata = atual.filter((t) => t.toLowerCase() !== termoLimpo.toLowerCase());
      return [termoLimpo, ...semDuplicata].slice(0, MAX_BUSCAS_RECENTES);
    });
  }, []);

  const registrarCarrinho = useCallback(async (): Promise<number> => {
    if (carrinho.length === 0 || enviando || !userId) return 0;
    setEnviando(true);
    try {
      const dataISO = diaRegistro ?? formatarDataISO(new Date());
      const itens = carrinho.map((item) => ({
        nomeAtividade: item.nomeAtividade,
        duracaoMinutos: item.duracaoMinutos,
        horarioRegistro: item.horarioRegistro,
      }));
      // sem internet, o registro fica guardado no celular e sobe sozinho depois
      await executarOuGuardar({ tipo: 'ATIVIDADE', payload: { dataISO, itens } }, () =>
        registrarAtividades({ userId, data: dataISO, itens })
      );
      const quantidade = carrinho.length;
      setCarrinho([]);
      setDiaRegistro(null);
      return quantidade;
    } finally {
      setEnviando(false);
    }
  }, [carrinho, enviando, userId, executarOuGuardar, diaRegistro]);

  return (
    <AtividadeFisicaContext.Provider
      value={{
        carrinho,
        adicionarAoCarrinho,
        removerDoCarrinho,
        mudarDuracao,
        limparCarrinho,
        buscasRecentes,
        registrarBuscaRecente,
        registrarCarrinho,
        enviando,
        diaRegistro,
        setDiaRegistro,
      }}
    >
      {children}
    </AtividadeFisicaContext.Provider>
  );
}

export function useAtividadeFisica() {
  const ctx = useContext(AtividadeFisicaContext);
  if (!ctx) {
    throw new Error('useAtividadeFisica precisa ser usado dentro de <AtividadeFisicaProvider>');
  }
  return ctx;
}