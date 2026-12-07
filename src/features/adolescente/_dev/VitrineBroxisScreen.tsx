// src/features/adolescente/_dev/VitrineBroxisScreen.tsx
//
// VITRINE DO BRÓXIS — só para desenvolvimento.
// Abre na hora cada momento do mascote (evolução de fase, sequência, conclusões, sem conexão,
// tour, poses e fases do perfil) com dados FICTÍCIOS, sem depender de XP, data, banco ou de
// limpar os dados do app. Não grava nada no servidor.
//
// SEGURANÇA: a rota só é registrada quando __DEV__ é true (app rodando pelo `npx expo start`).
// No build dos alunos (EAS/produção) __DEV__ é false: a rota e o botão em "Mais" não existem.
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { AdolescenteStackParamList } from '../../../navigation/AdolescenteNavigator';
import { AppText } from '../../../shared/ui/AppText';
import { ScreenHeader } from '../../../shared/ui/ScreenHeader';
import { BroxisPose, type PoseBroxis } from '../../../shared/ui/BroxisPose';
import SemConexaoScreen from '../../../shared/ui/SemConexaoScreen';
import { colors } from '../../../shared/theme/colors';
import { typography } from '../../../shared/theme/typography';
import { getSemanaAtual } from '../../../shared/utils/data';
import { useAuth } from '../../../shared/contexts/AuthContext';
import { EvolucaoBroxisModal } from '../recompensas/components/EvolucaoBroxisModal';
import { recompensaDeFase } from '../recompensas/utils/recompensas';
import { BroxisEvolucao } from '../perfil/components/BroxisEvolucao';
import { FASES_PADRAO, type FaseId } from '../perfil/utils/fasesMascote';
import { salvarFaseVista } from '../perfil/services/faseVistaService';
import CelebracaoSequenciaModal from '../home/components/CelebracaoSequenciaModal';
import PerdaSequenciaOverlay from '../home/components/PerdaSequenciaOverlay';
import type { DiaSemana } from '../home/types/statusDia';
import { useTour } from '../tour/TourContext';

type Nav = NativeStackNavigationProp<AdolescenteStackParamList>;
type Aberto = null | 'evo-jovem' | 'evo-adulto' | 'sequencia' | 'perda' | 'sem-conexao';

const POSES: PoseBroxis[] = ['comemorando', 'medalha', 'torcida', 'determinado', 'apresentando', 'chorando', 'pensativo', 'tchau'];
const FASES: FaseId[] = ['filhote', 'jovem', 'adulto'];

export default function VitrineBroxisScreen() {
  const navigation = useNavigation<Nav>();
  const { userId } = useAuth();
  const { iniciar: iniciarTour } = useTour();
  const [aberto, setAberto] = useState<Aberto>(null);
  const [rodada, setRodada] = useState(0); // muda a key: replay das poses
  const [aviso, setAviso] = useState<string | null>(null);
  const fechar = () => setAberto(null);

  // semana fictícia: dias passados mantidos, hoje mantido, futuros em aberto
  const dias = useMemo<DiaSemana[]>(() => {
    const semana = getSemanaAtual();
    const hoje = semana.find((d) => d.data === new Date().toISOString().slice(0, 10))?.data ?? semana[3].data;
    return semana.map((d): DiaSemana => ({ ...d, status: d.data < hoje ? 'mantido' : d.data === hoje ? 'hoje_mantido' : 'futuro' }));
  }, []);

  const evoJovem = recompensaDeFase(FASES_PADRAO, 'jovem');
  const evoAdulto = recompensaDeFase(FASES_PADRAO, 'adulto');
  const evo = aberto === 'evo-jovem' ? evoJovem : aberto === 'evo-adulto' ? evoAdulto : null;

  async function prepararEvolucaoReal() {
    if (!userId) return;
    await salvarFaseVista(userId, 'filhote');
    setAviso('Pronto: este celular agora "lembra" do Broxinho. Se a conta tiver 500 XP ou mais, a evolução aparece ao voltar para a Home.');
  }

  return (
    <SafeAreaView style={styles.tela} edges={['top', 'bottom']}>
      <ScreenHeader titulo="Vitrine do Bróxis" subtitulo="só em desenvolvimento" onVoltar={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <AppText style={styles.nota}>Dados fictícios. Nada aqui é salvo no servidor.</AppText>

        <Secao titulo="Evolução de fase">
          <Botao icone="trending-up" texto="Broxinho → Broxis" onPress={() => setAberto('evo-jovem')} />
          <Botao icone="star" texto="Broxis → Super Broxis" onPress={() => setAberto('evo-adulto')} />
          <Botao icone="refresh" texto="Preparar evolução real (volta a fase vista para Broxinho)" onPress={prepararEvolucaoReal} />
          {!!aviso && <AppText style={styles.aviso}>{aviso}</AppText>}
        </Secao>

        <Secao titulo="Sequência">
          <Botao icone="flame" texto="Celebração da sequência (Torcida)" onPress={() => setAberto('sequencia')} />
          <Botao icone="sad" texto="Sequência perdida (Chorando)" onPress={() => setAberto('perda')} />
        </Secao>

        <Secao titulo="Conclusões">
          <Botao icone="gift" texto="Lição completa (Comemorando)" onPress={() => navigation.navigate('LicaoCompleta', { xpGanho: 20 })} />
          <Botao icone="trophy" texto="Módulo completo (Medalha)" onPress={() => navigation.navigate('ModuloCompleta', { xpGanho: 60, acertosPercentual: 85 })} />
          <Botao icone="ribbon" texto="Trilha completa (Medalha)" onPress={() => navigation.navigate('TrilhaCompleta', { xpGanho: 150, acertosPercentual: 92 })} />
          <AppText style={styles.dica}>O botão CONTINUAR dessas telas leva para a Trilha.</AppText>
        </Secao>

        <Secao titulo="Outros">
          <Botao icone="cloud-offline" texto="Sem conexão (Pensativo)" onPress={() => setAberto('sem-conexao')} />
          <Botao icone="map" texto="Tour (abertura e fim com poses)" onPress={() => { navigation.navigate('Home'); iniciarTour(); }} />
        </Secao>

        <Secao titulo="Poses (toque para repetir a entrada)">
          <Pressable style={styles.grade} onPress={() => setRodada((r) => r + 1)} accessibilityRole="button" accessibilityLabel="Repetir a entrada das poses">
            {POSES.map((p) => (
              <View key={`${p}-${rodada}`} style={styles.celula}>
                <BroxisPose pose={p} tamanho={120} movimento={p === 'chorando' ? 'soluco' : 'flutuar'} />
                <AppText style={styles.legenda}>{p}</AppText>
              </View>
            ))}
          </Pressable>
        </Secao>

        <Secao titulo="Fases no perfil (toque no Bróxis)">
          <View style={styles.fases}>
            {FASES.map((f) => (
              <View key={f} style={styles.celulaFase}>
                <BroxisEvolucao fase={f} size={110} />
                <AppText style={styles.legenda}>{FASES_PADRAO.find((x) => x.fase === f)?.titulo}</AppText>
              </View>
            ))}
          </View>
        </Secao>
      </ScrollView>

      {evo?.tipo === 'fase' && (
        <EvolucaoBroxisModal
          key={evo.chave}
          fase={evo.fase}
          anterior={evo.anterior}
          proxima={evo.proxima}
          trilha={evo.trilha}
          posicao={evo.posicao}
          total={evo.total}
          restantes={0}
          onContinuar={fechar}
          onVerPerfil={() => { fechar(); navigation.navigate('Profile'); }}
          onPularTudo={fechar}
        />
      )}

      <CelebracaoSequenciaModal visivel={aberto === 'sequencia'} sequenciaAtual={5} dias={dias} onFechar={fechar} />
      <PerdaSequenciaOverlay visivel={aberto === 'perda'} onFinalizado={fechar} diasPerdidos={5} recorde={8} />

      <Modal visible={aberto === 'sem-conexao'} animationType="slide" onRequestClose={fechar}>
        <SemConexaoScreen tentando={false} onTentarNovamente={fechar} onSair={fechar} />
      </Modal>
    </SafeAreaView>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <View style={styles.secao}>
      <AppText style={styles.secaoTitulo}>{titulo}</AppText>
      <View style={styles.cartao}>{children}</View>
    </View>
  );
}

function Botao({ icone, texto, onPress }: { icone: keyof typeof Ionicons.glyphMap; texto: string; onPress: () => void }) {
  return (
    <Pressable style={({ pressed }) => [styles.botao, pressed && { opacity: 0.6 }]} onPress={onPress} accessibilityRole="button" accessibilityLabel={texto}>
      <Ionicons name={icone} size={20} color={colors.primaryDark} />
      <AppText style={styles.botaoTexto}>{texto}</AppText>
      <Ionicons name="chevron-forward" size={16} color={colors.placeholder} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F3F8EE' },
  conteudo: { padding: 20, paddingBottom: 40, gap: 18 },
  nota: { fontFamily: typography.regular, fontSize: 13, color: '#4A6356' },
  secao: { gap: 8 },
  secaoTitulo: { fontFamily: typography.bold, fontSize: 13, letterSpacing: 0.5, color: colors.primaryDark },
  cartao: { backgroundColor: colors.white, borderRadius: 16, paddingVertical: 4, paddingHorizontal: 12 },
  botao: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  botaoTexto: { flex: 1, fontFamily: typography.semiBold, fontSize: 14, color: colors.primaryDark },
  aviso: { fontFamily: typography.regular, fontSize: 12, color: colors.primaryShadow, paddingBottom: 10 },
  dica: { fontFamily: typography.regular, fontSize: 12, color: colors.placeholder, paddingBottom: 10 },
  grade: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingVertical: 10 },
  celula: { width: '48%', alignItems: 'center', marginBottom: 12 },
  legenda: { fontFamily: typography.semiBold, fontSize: 12, color: '#4A6356', marginTop: 2 },
  fases: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12 },
  celulaFase: { alignItems: 'center' },
});
