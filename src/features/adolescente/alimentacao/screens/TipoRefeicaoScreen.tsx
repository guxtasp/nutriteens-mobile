// src/features/adolescente/screens/TipoRefeicaoScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AdolescenteStackParamList } from '../../../../navigation/AdolescenteNavigator';
import { AppText } from '../../../../shared/ui/AppText';
import { ScreenHeader } from '../../../../shared/ui/ScreenHeader';
import { colors } from '../../../../shared/theme/colors';
import { typography } from '../../../../shared/theme/typography';
import HomeBottomBar, { useAlturaBarraAbas } from '../../_shared/components/HomeBottomBar';
import QuickActionsMenu from '../../_shared/components/QuickActionsMenu';
import type { TipoRefeicao } from '../services/alimentacaoService';
import GuiaAlimentacaoSheet from '../components/GuiaAlimentacaoSheet';
import { ICONE_POR_TIPO_REFEICAO } from '../utils/refeicaoInfo';
import { refeicaoSugeridaPorHora } from '../utils/horarioRefeicao';


type NavigationProp = NativeStackNavigationProp<AdolescenteStackParamList, 'TipoRefeicao'>;

const REFEICOES: { tipo: TipoRefeicao; nome: string }[] = [
  // mesmo nome do recordatório ("Café da manhã"): o nome vira o título da tela de busca
  { tipo: 'CAFE_DA_MANHA', nome: 'Café da manhã' },
  { tipo: 'LANCHE_MANHA', nome: 'Lanche da manhã' },
  { tipo: 'ALMOCO', nome: 'Almoço' },
  { tipo: 'LANCHE_TARDE', nome: 'Lanche da tarde' },
  { tipo: 'JANTAR', nome: 'Jantar' },
  { tipo: 'CEIA', nome: 'Ceia' },
];
export default function TipoRefeicaoScreen() {
  const alturaBarra = useAlturaBarraAbas();
  const navigation = useNavigation<NavigationProp>();
  const [menuAberto, setMenuAberto] = useState(false);
  const [sheetGuia, setSheetGuia] = useState(false);
  // calculada uma vez ao abrir a tela: a lista não deve trocar o destaque enquanto a pessoa olha
  const [sugerida] = useState(() => refeicaoSugeridaPorHora(new Date().getHours()));

  // Vai direto para a busca. A tela de método (MetodoRegistroAlimentar) ficou registrada no
  // navegador, mas saiu do caminho: hoje ela só tinha uma opção funcionando ("Pesquise") e
  // a de foto aparecia primeiro como INDISPONÍVEL, um toque a mais em todo registro
  // (avaliação heurística, H7/H8). Quando o registro por foto existir, é só voltar a navegar para ela.
  function selecionar(item: (typeof REFEICOES)[number]) {
    navigation.navigate('BuscaAlimento', { tipo: item.tipo, nomeRefeicao: item.nome });
  }

  // mesmo tratamento de seleção usado na Home — mantém consistente caso o
  // usuário abra o menu rápido de novo a partir desta tela
  function handleSelecionarAcao(opcao: 'alimentacao' | 'agua' | 'atividade') {
    setMenuAberto(false);
    if (opcao === 'atividade') navigation.navigate('AtividadeFisica');
    else if (opcao === 'agua') navigation.navigate('ConsumoAgua');
    else if (opcao === 'alimentacao') navigation.navigate('TipoRefeicao');
  }

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <ScreenHeader
        titulo="Alimentação"
        subtitulo="Diga pra gente: o que comeu agora?"
        onVoltar={() => navigation.goBack()}
      />

      <View style={styles.corpo}>
        <View style={styles.perguntaLinha}>
          <AppText style={styles.pergunta}>Qual você vai registrar agora?</AppText>
          <Pressable
            onPress={() => setSheetGuia(true)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Como registrar uma refeição"
          >
            <Ionicons name="information-circle" size={25} color={colors.primary} />
          </Pressable>
        </View>

        <FlatList
          data={REFEICOES}
          keyExtractor={(item) => item.tipo}
          contentContainerStyle={{ gap: 14, paddingBottom: alturaBarra + 24 }}
          renderItem={({ item }) => {
            const ehAgora = item.tipo === sugerida;
            return (
              <Pressable
                style={({ pressed }) => [styles.card, ehAgora && styles.cardAgora, pressed && styles.cardPressionado]}
                onPress={() => selecionar(item)}
                accessibilityRole="button"
                accessibilityLabel={`Registrar ${item.nome}${ehAgora ? ', sugerido para agora' : ''}`}
              >
                <View style={styles.cardEsquerda}>
                  <Ionicons name={ICONE_POR_TIPO_REFEICAO[item.tipo]} size={20} color={colors.primaryDark} />
                  <AppText style={styles.cardTexto}>{item.nome}</AppText>
                  {ehAgora && (
                    <View style={styles.seloAgora}>
                      <AppText style={styles.seloAgoraTexto}>AGORA</AppText>
                    </View>
                  )}
                </View>
                <View style={styles.botaoAdicionar}>
                  <Ionicons name="add" size={18} color={colors.white} />
                </View>
              </Pressable>
            );
          }}
        />
      </View>

      <QuickActionsMenu
        aberto={menuAberto}
        onFechar={() => setMenuAberto(false)}
        onSelecionar={handleSelecionarAcao}
      />
      <HomeBottomBar activeTab="alimentacao" menuAberto={menuAberto} onAbrirMenu={() => setMenuAberto((v) => !v)} />
      {/* o menu rápido era montado duas vezes (um por cima do outro); ficou só o de cima */}
      <GuiaAlimentacaoSheet visivel={sheetGuia} onFechar={() => setSheetGuia(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: colors.white ?? '#fff' },
  tituloBloco: { flex: 1, alignItems: 'center' },
  titulo: { fontFamily: typography.bold, fontSize: 20, color: colors.primaryDark, textAlign: 'center' },
  subtitulo: { fontFamily: typography.regular, fontSize: 12, color: colors.textoSuave, textAlign: 'center', marginTop: 2 },
  corpo: { flex: 1, paddingHorizontal: 24, paddingTop: 12, },
  perguntaLinha: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16, justifyContent: 'center' },
  pergunta: { fontFamily: typography.bold, fontSize: 16, color: colors.primaryDark, flexShrink: 1 },
  card: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1.5, borderColor: colors.bordaSuave, borderRadius: 16,
    paddingVertical: 14, paddingHorizontal: 16, minHeight: 56,
  },
  cardAgora: { borderColor: colors.primary, backgroundColor: colors.superficieSuave },
  cardPressionado: { opacity: 0.7 },
  seloAgora: { backgroundColor: colors.primaryDark, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  seloAgoraTexto: { fontFamily: typography.bold, fontSize: 10, letterSpacing: 0.5, color: colors.white },
  cardEsquerda: { flexDirection: 'row', alignItems: 'center', gap: 12,  },
  cardTexto: { fontFamily: typography.bold, fontSize: 16, color: colors.primaryDark },
  botaoAdicionar: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});