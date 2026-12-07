// src/features/adolescente/components/CarrinhoAlimentosSheet.tsx
import React, { useEffect, useRef, useState } from 'react';
import { View, Modal, Pressable, ScrollView, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../../../../shared/ui/AppText';
import { colors } from '../../../../shared/theme/colors';
import { typography } from '../../../../shared/theme/typography';
import { ItemCarrinhoAlimento } from '../types/alimentacao';
import SeletorDiaRegistro from '../../_shared/components/SeletorDiaRegistro';
import { useRespiroInferior } from '../../../../shared/hooks/useRespiroInferior';

type Props = {
  visivel: boolean;
  itens: ItemCarrinhoAlimento[];
  onFechar: () => void;
  onRemover: (alimentoId: string) => void;
  onRegistrar: () => void;
  registrando: boolean;
  /** dia do registro: null = hoje */
  diaRegistro?: string | null;
  onMudarDia?: (iso: string | null) => void;
};

export default function CarrinhoAlimentosSheet({
  visivel, itens, onFechar, onRemover, onRegistrar, registrando, diaRegistro, onMudarDia,
}: Props) {
  // folha presa embaixo: o respiro soma a barra do Android (edge-to-edge); ver shared/utils/areaSegura.ts
  const respiroFolha = useRespiroInferior(32);
  const [montado, setMontado] = useState(visivel);

  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const sheetTranslateY = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (visivel) {
      setMontado(true);
      backdropOpacity.setValue(0);
      sheetTranslateY.setValue(400);

      Animated.parallel([
        Animated.timing(backdropOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(sheetTranslateY, { toValue: 0, friction: 9, tension: 65, useNativeDriver: true }),
      ]).start();
    } else if (montado) {
      Animated.parallel([
        Animated.timing(backdropOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(sheetTranslateY, { toValue: 400, duration: 200, useNativeDriver: true }),
      ]).start(() => setMontado(false));
    }
  }, [visivel]);

  if (!montado) return null;

  return (
    <Modal navigationBarTranslucent statusBarTranslucent visible transparent animationType="none" onRequestClose={onFechar}>
      <Pressable style={StyleSheet.absoluteFillObject} onPress={onFechar}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
      </Pressable>

      <Animated.View style={[styles.sheetWrapper, { transform: [{ translateY: sheetTranslateY }] }]}>
        <Pressable style={[styles.sheet, { paddingBottom: respiroFolha }]} onPress={() => {}}>
          <View style={styles.puxador} />

          <View style={styles.cabecalho}>
            <View style={styles.badge}>
              {/* "Lista" não dizia o que era: é o prato que a pessoa está montando */}
              <AppText style={styles.badgeTexto}>Meu prato</AppText>
              <View style={styles.contador}>
                <AppText style={styles.contadorTexto}>{itens.length}</AppText>
              </View>
            </View>
            <SeletorDiaRegistro dia={diaRegistro ?? null} onMudar={onMudarDia} />
          </View>

          <ScrollView style={{ maxHeight: 280 }}>
            {itens.map((item) => (
              <View key={item.alimento.id} style={styles.item}>
                <View style={{ flex: 1 }}>
                  <AppText style={styles.itemNome}>{item.alimento.nome}</AppText>
                  <AppText style={styles.itemClassificacao}>{item.alimento.classificacao_nova.replace(/_/g, ' ')}</AppText>
                </View>

                {/* sem "– n +": o registro é só de presença (D11) */}
                <Pressable
                  onPress={() => onRemover(item.alimento.id)}
                  style={styles.botaoTirar}
                  accessibilityRole="button"
                  accessibilityLabel={`Tirar ${item.alimento.nome} do prato`}
                >
                  <Ionicons name="close" size={18} color={colors.primaryDark} />
                </Pressable>
              </View>
            ))}
          </ScrollView>

          <Pressable
            style={[styles.botao, itens.length > 0 && !registrando ? styles.botaoAtivo : styles.botaoInativo]}
            onPress={onRegistrar}
            disabled={itens.length === 0 || registrando}
            accessibilityRole="button"
            accessibilityState={{ disabled: itens.length === 0 || registrando, busy: registrando }}
          >
            <AppText style={styles.botaoTexto}>{registrando ? 'REGISTRANDO...' : 'REGISTRAR'}</AppText>
          </Pressable>
        </Pressable>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheetWrapper: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  sheet: { backgroundColor: colors.white ?? '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  puxador: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#D9E2E8', alignSelf: 'center', marginBottom: 16 },
  cabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  badgeTexto: { fontFamily: typography.bold, fontSize: 16, color: colors.primaryDark },
  contador: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primaryDark, alignItems: 'center', justifyContent: 'center' },
  contadorTexto: { fontFamily: typography.bold, fontSize: 11, color: '#fff' },
  hoje: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  hojeTexto: { fontFamily: typography.bold, fontSize: 16, color: colors.primaryDark },
  item: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: colors.bordaSuave, borderRadius: 10,
    paddingVertical: 10, paddingHorizontal: 14, marginBottom: 10,
  },
  itemNome: { fontFamily: typography.bold, fontSize: 14, color: colors.primaryDark },
  itemClassificacao: { fontFamily: typography.regular, fontSize: 11, color: colors.textoSuave, marginTop: 2, textTransform: 'capitalize' },
  botaoTirar: { width: 44, height: 44, marginRight: -10, alignItems: 'center', justifyContent: 'center' },
  botao: { borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 12 },
  // texto branco no verde claro dava 2,1:1; no verde-escuro dá 10:1
  botaoAtivo: { backgroundColor: colors.primaryDark },
  botaoInativo: { backgroundColor: '#D9E2E8' },
  botaoTexto: { fontFamily: typography.bold, fontSize: 13, color: '#fff' },
});