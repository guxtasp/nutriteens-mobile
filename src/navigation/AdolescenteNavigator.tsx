// src/navigation/AdolescenteNavigator.tsx
import ReceitaCompartilhadaScreen from '../features/adolescente/social/screens/ReceitaCompartilhadaScreen';
import NotificacoesScreen from '../features/adolescente/notificacoes/screens/NotificacoesScreen';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BroxisConversaScreen from '../features/adolescente/triagem/screens/BroxisConversaScreen';
import RecordatorioRefeicaoScreen from '../features/adolescente/triagem/recordatorio/screens/RecordatorioRefeicaoScreen';
import EbiaPerguntaScreen from '../features/adolescente/triagem/ebia/screens/EbiaPerguntaScreen';
import HomeScreen from '../features/adolescente/home/screens/HomeScreen';
import SequenciaScreen from '../features/adolescente/home/screens/SequenciaScreen';
import JogosScreen from '../features/adolescente/jogos/screens/JogosScreen';
import JogoMemoriaScreen from '../features/adolescente/jogos/screens/JogoMemoriaScreen';
import JogoNovaScreen from '../features/adolescente/jogos/screens/JogoNovaScreen';
import VitaminasScreen from '../features/adolescente/vitaminas/screens/VitaminasScreen';
import NutrienteDetalheScreen from '../features/adolescente/vitaminas/screens/NutrienteDetalheScreen';
import TesteNutrienteScreen from '../features/adolescente/vitaminas/screens/TesteNutrienteScreen';
import type { NutrienteChave } from '../features/adolescente/alimentacao/utils/nutrientesPorGrupo';
import ScannerAlimentoScreen from '../features/adolescente/scanner/screens/ScannerAlimentoScreen';
import ResultadoScannerScreen from '../features/adolescente/scanner/screens/ResultadoScannerScreen';
import CadastroProdutoScannerScreen from '../features/adolescente/scanner/screens/CadastroProdutoScannerScreen';
import type { MotivoSolicitacao } from '../features/adolescente/scanner/services/scannerService';
import ReceitasComIngredientesScreen from '../features/adolescente/receitas-ingredientes/screens/ReceitasComIngredientesScreen';
import ReceitasSalvasScreen from '../features/adolescente/receitas-ingredientes/screens/ReceitasSalvasScreen';
import SugestoesAlimentaresScreen from '../features/adolescente/alimentacao/screens/SugestoesAlimentaresScreen';
import AlimentacaoHomeScreen from '../features/adolescente/alimentacao/screens/AlimentacaoHomeScreen';
import TrilhaScreen from '../features/adolescente/trilha/screens/TrilhaScreen';
import LicaoDetalheScreen from '../features/adolescente/trilha/screens/LicaoDetalheScreen';
import LicaoCompletaScreen from '../features/adolescente/trilha/screens/LicaoCompletaScreen';
import ModuloCompletaScreen from '../features/adolescente/trilha/screens/ModuloCompletaScreen';
import TrilhaCompletaScreen from '../features/adolescente/trilha/screens/TrilhaCompletaScreen';
import SocialScreen from '../features/adolescente/social/screens/SocialScreen';
import JardimScreen from '../features/adolescente/social/screens/JardimScreen';
import DesafioGrupoScreen from '../features/adolescente/social/screens/DesafioGrupoScreen';
import DesafioDetalheScreen from '../features/adolescente/social/screens/DesafioDetalheScreen';
import NovoDesafioScreen from '../features/adolescente/social/screens/NovoDesafioScreen';
import JardimDetalheScreen from '../features/adolescente/social/screens/JardimDetalheScreen';
import NovoJardimScreen from '../features/adolescente/social/screens/NovoJardimScreen';
import ListaAmigosScreen from '../features/adolescente/social/screens/ListaAmigosScreen';
import PerfilAmigoScreen from '../features/adolescente/social/screens/PerfilAmigoScreen';
import MaisScreen from '../features/adolescente/_shared/screens/MaisScreen';
import AcessibilidadeScreen from '../features/adolescente/_shared/screens/AcessibilidadeScreen';
import AtividadeFisicaScreen from '../features/adolescente/atividade-fisica/screens/AtividadeFisicaScreen';
import BuscaAtividadeScreen from '../features/adolescente/atividade-fisica/screens/BuscaAtividadeScreen';
import ProfileScreen from '../features/adolescente/perfil/screens/ProfileScreen';
import { AtividadeFisicaProvider } from '../features/adolescente/atividade-fisica/contexts/AtividadeFisicaContext';
import ConsumoAguaScreen from '../features/adolescente/agua/screens/ConsumoAguaScreen';
import TipoRefeicaoScreen from '../features/adolescente/alimentacao/screens/TipoRefeicaoScreen';
import MetodoRegistroScreen from '../features/adolescente/alimentacao/screens/MetodoRegistroScreen';
import type { Alimento, TipoRefeicao } from '../features/adolescente/alimentacao/services/alimentacaoService';
import NovoAlimentoOrigemScreen from '../features/adolescente/alimentacao/screens/NovoAlimentoOrigemScreen';
import type { OrigemAlimento } from '../features/adolescente/alimentacao/screens/NovoAlimentoOrigemScreen';
import BuscaAlimentoScreen from '../features/adolescente/alimentacao/screens/BuscaAlimentoScreen';
import NovoAlimentoFormScreen from '../features/adolescente/alimentacao/screens/NovoAlimentoFormScreen';
import AlimentoCadastradoScreen from '../features/adolescente/alimentacao/screens/AlimentoCadastradoScreen';
import FeedbackRefeicaoScreen from '../features/adolescente/alimentacao/screens/FeedbackRefeicaoScreen';
import { AlimentacaoProvider } from '../features/adolescente/alimentacao/contexts/AlimentacaoContext';
import LembretesScreen from '../features/adolescente/notificacoes/screens/LembretesScreen';
import LembretesGate from '../features/adolescente/notificacoes/components/LembretesGate';
import MissoesScreen from '../features/adolescente/missoes/screens/MissoesScreen';
import MetricasScreen from '../features/adolescente/metricas/screens/MetricasScreen';
import AlbumCartasScreen from '../features/adolescente/cartas/screens/AlbumCartasScreen';
import ExtratoXpScreen from '../features/adolescente/perfil/screens/ExtratoXpScreen';
import VitrineBroxisScreen from '../features/adolescente/_dev/VitrineBroxisScreen';
import ApagarDadosScreen from '../features/adolescente/perfil/screens/ApagarDadosScreen';
import ApagarConfirmarScreen from '../features/adolescente/perfil/screens/ApagarConfirmarScreen';
import ApagarProntoScreen from '../features/adolescente/perfil/screens/ApagarProntoScreen';
import type { CategoriaTroca } from '../features/adolescente/trocas/utils/trocas';
import type { TrocaSugerida } from '../features/adolescente/trocas/services/trocasService';
import OfflineBanner from '../shared/offline/OfflineBanner';
import { OfflineProvider } from '../shared/offline/OfflineContext';
import RecompensasHost from '../features/adolescente/recompensas/components/RecompensasHost';
import { TourProvider } from '../features/adolescente/tour/TourContext';
import LegalDocumentoScreen from '../features/legal/screens/LegalDocumentoScreen';
import TrocaBaralhoScreen from '../features/adolescente/trocas/screens/TrocaBaralhoScreen';
import TrocaTesteiScreen from '../features/adolescente/trocas/screens/TrocaTesteiScreen';
import TrocasGuardadasScreen from '../features/adolescente/trocas/screens/TrocasGuardadasScreen';
import ReaceiteTermosHost from '../features/legal/components/ReaceiteTermosHost';

export type AdolescenteStackParamList = {
  // conversa com o Bróxis antes do recordatório (nome de rota mantido de propósito)
  TriagemIntro: undefined;
  RecordatorioRefeicao: { indice: number; recordatorioId?: string };
  EbiaPergunta: { indice: number; respostasAnteriores: boolean[] };
  Home: undefined;
  Sequencia: undefined;
  Missoes: undefined;
  Metricas: { aba?: 'resumo' | 'habitos' | 'conquistas' | string } | undefined;
  Alimentacao: undefined;
  SugestoesAlimentares: { categoria?: CategoriaTroca } | undefined;
  // baralho de ideias de uma categoria; `trocaInicialId` abre já numa carta (ideia do dia)
  TrocaBaralho: { categoria: CategoriaTroca; trocaInicialId?: string };
  TrocaTestei: { trocaId: string };
  TrocasGuardadas: undefined;
  ReceitasIngredientes: undefined;
  ReceitasSalvas: undefined;
  Vitaminas: undefined;
  Jogos: undefined;
  JogoNova: undefined;
  JogoMemoria: undefined;
  NutrienteDetalhe: { nutriente: NutrienteChave };
  TesteNutriente: { nutriente: NutrienteChave };
  Trilha: undefined;
  LicaoDetalhe: {
    licaoId: string;
    tipo: 'conteudo' | 'quiz' | 'atividade_rastreavel';
    titulo: string;
    xpRecompensa: number;
  };
  // Lição comum — não fechou módulo nem trilha.
  /** `pendente`: concluída sem internet; o XP é creditado quando a lição for enviada */
  LicaoCompleta: { xpGanho: number; pendente?: boolean };
  // Essa era a última lição pendente do módulo (a Revisão dele) — mostra
  // ACERTOS além do XP (decisão 3 do histórico de desenho).
  ModuloCompleta: { xpGanho: number; acertosPercentual: number };
  // Essa era a última lição pendente da trilha inteira (o "Fechamento do
  // Capítulo" do módulo 3) — também mostra ACERTOS.
  TrilhaCompleta: { xpGanho: number; acertosPercentual: number };
  Social: undefined;
  // Só o que o banco libera a um amigo; apelido/avatar vêm só pra tela não piscar.
  PerfilAmigo: { amizadeId: string; apelido: string; avatar: string | null };
  ListaAmigos: undefined;
  Jardim: undefined;
  JardimDetalhe: { id: string };
  NovoJardim: undefined;
  DesafioGrupo: undefined;
  DesafioDetalhe: { id: string };
  NovoDesafio: undefined;
  Mais: undefined;
  Lembretes: undefined;
  Acessibilidade: undefined;
  Notificacoes: undefined;
  ReceitaCompartilhada: { receitaId: string };
  AtividadeFisica: undefined;
  BuscaAtividade: undefined;
  Profile: undefined;
  AlbumCartas: undefined;
  ExtratoXp: undefined;
  // só em desenvolvimento (__DEV__): vitrine dos momentos do Bróxis
  VitrineBroxis: undefined;
  // "Apagar meus dados" (fase 5): Pronto recebe o código do registro anônimo
  ApagarDados: undefined;
  ApagarConfirmar: undefined;
  ApagarPronto: { codigo: string | null };
  BuscaAlimento: { tipo: TipoRefeicao; nomeRefeicao: string; alimentoRecemCriado?: Alimento };
  NovoAlimentoOrigem: { tipo: TipoRefeicao; nomeRefeicao: string };
  NovoAlimentoForm: { tipo: TipoRefeicao; nomeRefeicao: string; origem: OrigemAlimento };
  AlimentoCadastrado: { tipo: TipoRefeicao; nomeRefeicao: string; alimento: Alimento; jaExistia?: boolean };
  FeedbackRefeicao: {
  tipo: TipoRefeicao;
  nomeRefeicao: string;
  nivelQualidade: 'EXCELENTE' | 'EQUILIBRADO' | 'ATENCAO_ULTRAPROCESSADO';
  intensidade: number;
  processamento: string;
  nutricional: string;
  melhoria: string;
  missao: { titulo: string; texto: string; nutriente: string } | null;
  troca?: TrocaSugerida | null;
  };  
  ConsumoAgua: undefined;
  ScannerAlimento: undefined;
  ResultadoScanner: { codigo: string };
  CadastroProdutoScanner: { codigo: string; motivo?: MotivoSolicitacao };
  TipoRefeicao:undefined;
  MetodoRegistroAlimentar: { tipo: TipoRefeicao; nomeRefeicao: string };
  // abertos pelo reaceite dos termos (v2.0)
  TermosDeUso: { documento: 'termos' };
  PoliticaPrivacidade: { documento: 'privacidade' };
};

const Stack = createNativeStackNavigator<AdolescenteStackParamList>();

type EtapaOnboarding = 'APRESENTACAO' | 'CADASTRO' | 'TRIAGEM' | 'ORIENTACOES' | 'CONCLUIDO';

interface Props {
  etapaOnboarding: EtapaOnboarding;
}

export default function AdolescenteNavigator({ etapaOnboarding }: Props) {
  return (
    <OfflineProvider>
    <AtividadeFisicaProvider>
        <AlimentacaoProvider>
          <TourProvider>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {etapaOnboarding === 'TRIAGEM' ? (
                <>
                    <Stack.Screen name="TriagemIntro" component={BroxisConversaScreen} />
                    <Stack.Screen name="RecordatorioRefeicao" component={RecordatorioRefeicaoScreen} />
                    <Stack.Screen name="EbiaPergunta" component={EbiaPerguntaScreen} />
                    <Stack.Screen name="Home" component={HomeScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="Sequencia" component={SequenciaScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="Missoes" component={MissoesScreen} />
                    <Stack.Screen name="Metricas" component={MetricasScreen} />
                    <Stack.Screen name="Alimentacao" component={AlimentacaoHomeScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="SugestoesAlimentares" component={SugestoesAlimentaresScreen} />
                    <Stack.Screen name="TrocaBaralho" component={TrocaBaralhoScreen} />
                    <Stack.Screen name="TrocaTestei" component={TrocaTesteiScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="TrocasGuardadas" component={TrocasGuardadasScreen} />
                    <Stack.Screen name="ReceitasIngredientes" component={ReceitasComIngredientesScreen} />
                    <Stack.Screen name="ReceitasSalvas" component={ReceitasSalvasScreen} />
                    <Stack.Screen name="ScannerAlimento" component={ScannerAlimentoScreen} />
                    <Stack.Screen name="ResultadoScanner" component={ResultadoScannerScreen} />
                    <Stack.Screen name="CadastroProdutoScanner" component={CadastroProdutoScannerScreen} />
                    <Stack.Screen name="Vitaminas" component={VitaminasScreen} />
                    <Stack.Screen name="Jogos" component={JogosScreen} />
                    <Stack.Screen name="JogoNova" component={JogoNovaScreen} />
                    <Stack.Screen name="JogoMemoria" component={JogoMemoriaScreen} />
                    <Stack.Screen name="NutrienteDetalhe" component={NutrienteDetalheScreen} />
                    <Stack.Screen name="TesteNutriente" component={TesteNutrienteScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="Trilha" component={TrilhaScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="LicaoDetalhe" component={LicaoDetalheScreen} />
                    <Stack.Screen name="LicaoCompleta" component={LicaoCompletaScreen} />
                    <Stack.Screen name="ModuloCompleta" component={ModuloCompletaScreen} />
                    <Stack.Screen name="TrilhaCompleta" component={TrilhaCompletaScreen} />
                    <Stack.Screen name="Social" component={SocialScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="PerfilAmigo" component={PerfilAmigoScreen} />
                    <Stack.Screen name="ListaAmigos" component={ListaAmigosScreen} />
                    <Stack.Screen name="Jardim" component={JardimScreen} />
                    <Stack.Screen name="JardimDetalhe" component={JardimDetalheScreen} />
                    <Stack.Screen name="NovoJardim" component={NovoJardimScreen} />
                    <Stack.Screen name="DesafioGrupo" component={DesafioGrupoScreen} />
                    <Stack.Screen name="DesafioDetalhe" component={DesafioDetalheScreen} />
                    <Stack.Screen name="NovoDesafio" component={NovoDesafioScreen} />
                    <Stack.Screen name="Mais" component={MaisScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="Lembretes" component={LembretesScreen} />
                    <Stack.Screen name="Acessibilidade" component={AcessibilidadeScreen} />
                    <Stack.Screen name="Notificacoes" component={NotificacoesScreen} />
                    <Stack.Screen name="ReceitaCompartilhada" component={ReceitaCompartilhadaScreen} />
                    <Stack.Screen name="AtividadeFisica" component={AtividadeFisicaScreen} />
                    <Stack.Screen name="BuscaAtividade" component={BuscaAtividadeScreen} />
                    <Stack.Screen name="Profile" component={ProfileScreen} />
                    <Stack.Screen name="AlbumCartas" component={AlbumCartasScreen} />
                    <Stack.Screen name="ExtratoXp" component={ExtratoXpScreen} />
                    {__DEV__ && <Stack.Screen name="VitrineBroxis" component={VitrineBroxisScreen} />}
                    <Stack.Screen name="ApagarDados" component={ApagarDadosScreen} />
                    <Stack.Screen name="ApagarConfirmar" component={ApagarConfirmarScreen} />
                    <Stack.Screen name="ApagarPronto" component={ApagarProntoScreen} options={{ gestureEnabled: false }} />
                    <Stack.Screen name="ConsumoAgua" component={ConsumoAguaScreen} />
                    <Stack.Screen name="TipoRefeicao" component={TipoRefeicaoScreen} />
                    <Stack.Screen name="MetodoRegistroAlimentar" component={MetodoRegistroScreen} />
                    <Stack.Screen name="BuscaAlimento" component={BuscaAlimentoScreen} />
                    <Stack.Screen name="NovoAlimentoOrigem" component={NovoAlimentoOrigemScreen} />
                    <Stack.Screen name="NovoAlimentoForm" component={NovoAlimentoFormScreen} />
                    <Stack.Screen name="AlimentoCadastrado" component={AlimentoCadastradoScreen} />
                    <Stack.Screen name="FeedbackRefeicao" component={FeedbackRefeicaoScreen} />
                    <Stack.Screen name="TermosDeUso" component={LegalDocumentoScreen} initialParams={{ documento: 'termos' }} />
                    <Stack.Screen name="PoliticaPrivacidade" component={LegalDocumentoScreen} initialParams={{ documento: 'privacidade' }} />                    
                </>
                ) : (
                <>
                    <Stack.Screen name="Home" component={HomeScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="Sequencia" component={SequenciaScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="Alimentacao" component={AlimentacaoHomeScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="SugestoesAlimentares" component={SugestoesAlimentaresScreen} />
                    <Stack.Screen name="TrocaBaralho" component={TrocaBaralhoScreen} />
                    <Stack.Screen name="TrocaTestei" component={TrocaTesteiScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="TrocasGuardadas" component={TrocasGuardadasScreen} />
                    <Stack.Screen name="ReceitasIngredientes" component={ReceitasComIngredientesScreen} />
                    <Stack.Screen name="ReceitasSalvas" component={ReceitasSalvasScreen} />
                    <Stack.Screen name="ScannerAlimento" component={ScannerAlimentoScreen} />
                    <Stack.Screen name="ResultadoScanner" component={ResultadoScannerScreen} />
                    <Stack.Screen name="CadastroProdutoScanner" component={CadastroProdutoScannerScreen} />
                    <Stack.Screen name="Vitaminas" component={VitaminasScreen} />
                    <Stack.Screen name="Jogos" component={JogosScreen} />
                    <Stack.Screen name="JogoNova" component={JogoNovaScreen} />
                    <Stack.Screen name="JogoMemoria" component={JogoMemoriaScreen} />
                    <Stack.Screen name="NutrienteDetalhe" component={NutrienteDetalheScreen} />
                    <Stack.Screen name="TesteNutriente" component={TesteNutrienteScreen} options={{ presentation: 'modal' }} />
                    <Stack.Screen name="Trilha" component={TrilhaScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="LicaoDetalhe" component={LicaoDetalheScreen} />
                    <Stack.Screen name="LicaoCompleta" component={LicaoCompletaScreen} />
                    <Stack.Screen name="ModuloCompleta" component={ModuloCompletaScreen} />
                    <Stack.Screen name="TrilhaCompleta" component={TrilhaCompletaScreen} />
                    <Stack.Screen name="Social" component={SocialScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="PerfilAmigo" component={PerfilAmigoScreen} />
                    <Stack.Screen name="ListaAmigos" component={ListaAmigosScreen} />
                    <Stack.Screen name="Jardim" component={JardimScreen} />
                    <Stack.Screen name="JardimDetalhe" component={JardimDetalheScreen} />
                    <Stack.Screen name="NovoJardim" component={NovoJardimScreen} />
                    <Stack.Screen name="DesafioGrupo" component={DesafioGrupoScreen} />
                    <Stack.Screen name="DesafioDetalhe" component={DesafioDetalheScreen} />
                    <Stack.Screen name="NovoDesafio" component={NovoDesafioScreen} />
                    <Stack.Screen name="Mais" component={MaisScreen} options={{ animation: 'none' }} />
                    <Stack.Screen name="Lembretes" component={LembretesScreen} />
                    <Stack.Screen name="Acessibilidade" component={AcessibilidadeScreen} />
                    <Stack.Screen name="Notificacoes" component={NotificacoesScreen} />
                    <Stack.Screen name="ReceitaCompartilhada" component={ReceitaCompartilhadaScreen} />
                    <Stack.Screen name="Missoes" component={MissoesScreen} />
                    <Stack.Screen name="Metricas" component={MetricasScreen} />
                    <Stack.Screen name="AtividadeFisica" component={AtividadeFisicaScreen} />
                    <Stack.Screen name="BuscaAtividade" component={BuscaAtividadeScreen} />
                    <Stack.Screen name="Profile" component={ProfileScreen} />
                    <Stack.Screen name="AlbumCartas" component={AlbumCartasScreen} />
                    <Stack.Screen name="ExtratoXp" component={ExtratoXpScreen} />
                    {__DEV__ && <Stack.Screen name="VitrineBroxis" component={VitrineBroxisScreen} />}
                    <Stack.Screen name="ApagarDados" component={ApagarDadosScreen} />
                    <Stack.Screen name="ApagarConfirmar" component={ApagarConfirmarScreen} />
                    <Stack.Screen name="ApagarPronto" component={ApagarProntoScreen} options={{ gestureEnabled: false }} />
                    <Stack.Screen name="ConsumoAgua" component={ConsumoAguaScreen} />
                    <Stack.Screen name="TipoRefeicao" component={TipoRefeicaoScreen} />
                    <Stack.Screen name="MetodoRegistroAlimentar" component={MetodoRegistroScreen} />
                    <Stack.Screen name="BuscaAlimento" component={BuscaAlimentoScreen} />
                    <Stack.Screen name="NovoAlimentoOrigem" component={NovoAlimentoOrigemScreen} />
                    <Stack.Screen name="NovoAlimentoForm" component={NovoAlimentoFormScreen} />
                    <Stack.Screen name="AlimentoCadastrado" component={AlimentoCadastradoScreen} />
                    <Stack.Screen name="FeedbackRefeicao" component={FeedbackRefeicaoScreen} />
                    <Stack.Screen name="TermosDeUso" component={LegalDocumentoScreen} initialParams={{ documento: 'termos' }} />
                    <Stack.Screen name="PoliticaPrivacidade" component={LegalDocumentoScreen} initialParams={{ documento: 'privacidade' }} />
                </>
                )}
            </Stack.Navigator>
            {/* lembretes só depois da triagem (durante o onboarding não dispara nada) */}
            <LembretesGate ativo={etapaOnboarding !== 'TRIAGEM'} />
            <RecompensasHost ativo={etapaOnboarding !== 'TRIAGEM'} />
            {/* reaceite dos termos: só depois da triagem, em telas calmas */}
            <ReaceiteTermosHost ativo={etapaOnboarding !== 'TRIAGEM'} />
            <OfflineBanner />
          </TourProvider>
      </AlimentacaoProvider>
    </AtividadeFisicaProvider>
    </OfflineProvider>
  );
}
