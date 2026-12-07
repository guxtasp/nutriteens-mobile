import React, { useState } from 'react';
import { View, TextInput, TextInputProps, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { AppText } from './AppText';
import { ErroCampo } from './ErroCampo';

interface PasswordInputProps extends TextInputProps {
  label: string;
  hasError?: boolean;
  /** dica curta abaixo do campo (ex.: "Use pelo menos 8 caracteres.") */
  hint?: string;
  /** mensagem mostrada logo abaixo do campo (também marca a borda de erro) */
  erro?: string | null;
}

const ERROR_COLOR = colors.error ?? '#C0392B';

export function PasswordInput({ label, style, hasError, hint, erro, ...inputProps }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const comErro = hasError || !!erro;

  return (
    <View style={styles.wrapper}>
      <AppText style={styles.label}>{label}</AppText>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, comErro && styles.inputError, style]}
          secureTextEntry={!showPassword}
          accessibilityLabel={label}
          {...inputProps}
        />
        <Pressable
          style={styles.eyeIcon}
          onPress={() => setShowPassword((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
          hitSlop={8}
        >
          <Feather
            name={showPassword ? 'eye-off' : 'eye'}
            size={20}
            color={comErro ? ERROR_COLOR : colors.primaryDark}
          />
        </Pressable>
      </View>
      {/* o erro toma o lugar da dica: as duas juntas dizem a mesma coisa */}
      {erro ? <ErroCampo mensagem={erro} /> : !!hint && <AppText style={styles.hint}>{hint}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 24,
  },
  label: {
    fontFamily: typography.regular,
    fontSize: 14,
    color: colors.primaryDark,
    marginBottom: 6,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.primaryDark,
    borderRadius: 10,
    padding: 14,
    paddingRight: 44,
    fontFamily: typography.regular,
    color: colors.primaryDark,
  },
  inputError: {
    borderColor: ERROR_COLOR,
  },
  hint: {
    fontFamily: typography.regular,
    fontSize: 13,
    color: colors.textoSuave,
    marginTop: 6,
  },
  eyeIcon: {
    position: 'absolute',
    right: 14,
    top: 14,
  },
});