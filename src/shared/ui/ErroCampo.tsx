// src/shared/ui/ErroCampo.tsx
//
// Mensagem de erro presa logo abaixo de um campo de formulário.
// Por que existe: antes, o erro de validação só aparecia num aviso no topo da tela, que sumia
// em 4 s e não dizia qual campo estava errado (avaliação heurística, H9). Aqui o erro fica
// junto do campo até a pessoa corrigir, e o leitor de tela anuncia quando ele aparece.
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { AppText } from './AppText';

interface ErroCampoProps {
  mensagem?: string | null;
}

export function ErroCampo({ mensagem }: ErroCampoProps) {
  if (!mensagem) return null;
  return (
    <View style={styles.linha} accessibilityLiveRegion="polite" accessible accessibilityLabel={`Erro: ${mensagem}`}>
      <Feather name="alert-circle" size={14} color={colors.error} style={styles.icone} />
      <AppText style={styles.texto}>{mensagem}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 6,
  },
  icone: { marginTop: 2 },
  texto: {
    flex: 1,
    fontFamily: typography.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.error,
  },
});
