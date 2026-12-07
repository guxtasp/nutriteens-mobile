// src/features/adolescente/agua/components/GarrafaAnimada.tsx
//
// Garrafa de água do registro diário (versão aprovada na prévia "garrafa de água animada").
//  - tampa esportiva (base de rosca, bico verde-claro e alça);
//  - superfície com DUAS ondas em camadas, andando em sentidos opostos;
//  - ao registrar: uma GOTA cai até a superfície, faz um anel e respingos, e só então a água
//    sobe, balançando (as ondas crescem e acalmam);
//  - 6 bolhas de tamanhos e ritmos diferentes;
//  - marcas de 25%, 50% e 75% que acendem quando a água passa (com um "pop");
//  - reflexo fixo no vidro.
// Sem comemoração própria de meta nem reação ao toque (decisão do design).
// Desempenho: tudo é translate/scale/opacity com driver nativo; o nível é um bloco de altura
// fixa que sobe com translateY (animar `height` engasgava a thread do JS).
// Com "reduzir movimento": sem ondas andando, gota, bolhas nem balanço; só o nível muda.
import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Ellipse, Path, Rect } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../../shared/theme/colors';
import { typography } from '../../../../shared/theme/typography';
import { useReduzirMovimento } from '../../../../shared/hooks/useReduzirMovimento';

type Props = { progresso: number }; // 0 a 1 (pode passar de 1 depois da meta)

// A garrafa é desenhada no tamanho base (150×320) e AMPLIADA por escala, conforme o celular:
// até 1.4× em telas grandes, nunca menor que o tamanho base. A largura reserva espaço para a
// coluna "Hoje / Meta" ao lado (ConsumoAguaScreen), e a altura não passa de ~55% da tela.
const ESCALA_MAX = 1.4;
const RESERVA_LATERAL = 48 + 150; // margens da tela + coluna de texto ao lado
const ALTURA_TOTAL_BASE = 52 - 6 + 320; // tampa (com encaixe) + corpo
function escalaGarrafa(largTela: number, altTela: number) {
  const pelaLargura = (largTela - RESERVA_LATERAL) / 150;
  const pelaAltura = (altTela * 0.55) / ALTURA_TOTAL_BASE;
  return Math.max(1, Math.min(ESCALA_MAX, pelaLargura, pelaAltura));
}

const LARGURA = 150;
const ALTURA = 320;
const BORDA = 3;
const ALTURA_INTERNA = ALTURA - BORDA * 2;
const LARGURA_INTERNA = LARGURA - BORDA * 2;
// nível da água: nunca totalmente vazia nem colada na tampa
const NIVEL_MIN = 0.04;
const NIVEL_MAX = 0.92;

const AGUA = '#4A9DF5';
const AGUA_CLARA = '#7DB9FA';
const VIDRO = '#DCEFC4';
const CONTORNO = '#8BC34A';

// onda: 3 comprimentos de onda; andar 1 comprimento (LARGURA_INTERNA) emenda sem salto
const ONDA_ALT = 28;
const ONDA_LARG = LARGURA_INTERNA * 3;
function caminhoOnda(cristaPraCima: boolean) {
  const meio = LARGURA_INTERNA / 4;
  const pico = cristaPraCima ? 4 : 24;
  let d = `M0 14 Q${meio} ${pico} ${meio * 2} 14`;
  for (let x = meio * 4; x <= ONDA_LARG + 0.5; x += meio * 2) d += ` T${x} 14`;
  return `${d} V${ONDA_ALT} H0Z`;
}

/** bolhas: posição x (%), tamanho, duração e atraso (ms) */
const BOLHAS = [
  { x: 0.22, t: 7, dur: 2600, atraso: 0 },
  { x: 0.48, t: 5, dur: 3400, atraso: 800 },
  { x: 0.64, t: 9, dur: 2900, atraso: 1600 },
  { x: 0.36, t: 4, dur: 3800, atraso: 400 },
  { x: 0.78, t: 6, dur: 3100, atraso: 2200 },
  { x: 0.56, t: 8, dur: 2400, atraso: 1100 },
];
const MARCAS = [0.25, 0.5, 0.75];
const RESPINGOS = [-24, -8, 8, 24];

function alturaDoNivel(p: number) {
  const v = Math.max(0, Math.min(1, p));
  return ALTURA_INTERNA * (NIVEL_MIN + v * (NIVEL_MAX - NIVEL_MIN));
}

export default function GarrafaAnimada({ progresso }: Props) {
  const reduzir = useReduzirMovimento();
  const { width: largTela, height: altTela } = useWindowDimensions();
  const k = escalaGarrafa(largTela, altTela);
  const nivel = useRef(new Animated.Value(progresso)).current;
  const pulso = useRef(new Animated.Value(1)).current;
  const onda1 = useRef(new Animated.Value(0)).current;
  const onda2 = useRef(new Animated.Value(0)).current;
  const agito = useRef(new Animated.Value(1)).current; // escala vertical das ondas
  const gota = useRef(new Animated.Value(0)).current; // 0 topo .. 1 superfície
  const anel = useRef(new Animated.Value(0)).current;
  const respingo = useRef(new Animated.Value(0)).current;
  const bolhas = useRef(BOLHAS.map(() => new Animated.Value(0))).current;
  const marcas = useRef(MARCAS.map(() => new Animated.Value(1))).current;
  const anterior = useRef(progresso);
  const primeira = useRef(true);
  // y (dentro do corpo) da superfície onde a gota cai: valor animado para mudar sem redesenhar
  const ySup = useRef(new Animated.Value(ALTURA_INTERNA - alturaDoNivel(progresso))).current;

  // ── registro: gota -> sobe -> balança ───────────────────────────────────────────
  useEffect(() => {
    const antes = anterior.current;
    anterior.current = progresso;
    if (primeira.current) {
      primeira.current = false;
      nivel.setValue(progresso);
      return;
    }

    const subir = () => {
      Animated.spring(nivel, { toValue: progresso, friction: 6, tension: 40, useNativeDriver: true }).start();
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1.05, duration: 150, useNativeDriver: true }),
        Animated.spring(pulso, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]).start();
      if (!reduzir) {
        Animated.sequence([
          Animated.timing(agito, { toValue: 2, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(agito, { toValue: 0.7, duration: 320, useNativeDriver: true }),
          Animated.timing(agito, { toValue: 1.3, duration: 360, useNativeDriver: true }),
          Animated.timing(agito, { toValue: 1, duration: 500, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        ]).start();
      }
      // marcas que a água acabou de passar dão um "pop"
      MARCAS.forEach((m, i) => {
        if (!reduzir && antes < m && progresso >= m) {
          Animated.sequence([
            Animated.timing(marcas[i], { toValue: 1.4, duration: 160, useNativeDriver: true }),
            Animated.spring(marcas[i], { toValue: 1, friction: 4, useNativeDriver: true }),
          ]).start();
        }
      });
    };

    // só a SUBIDA tem gota (zerar/ajustar para baixo só desce)
    if (reduzir || progresso <= antes) {
      subir();
      return;
    }
    ySup.setValue(ALTURA_INTERNA - alturaDoNivel(antes));
    gota.setValue(0);
    anel.setValue(0);
    respingo.setValue(0);
    Animated.timing(gota, { toValue: 1, duration: 650, easing: Easing.in(Easing.quad), useNativeDriver: true }).start(
      ({ finished }) => {
        if (!finished) return;
        Animated.timing(anel, { toValue: 1, duration: 600, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
        Animated.timing(respingo, { toValue: 1, duration: 520, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
        subir();
      },
    );
  }, [progresso, reduzir, nivel, pulso, agito, gota, anel, respingo, marcas, ySup]);

  // ── loops: ondas e bolhas ───────────────────────────────────────────────────────
  useEffect(() => {
    if (reduzir) return;
    const loops: Animated.CompositeAnimation[] = [
      Animated.loop(Animated.timing(onda1, { toValue: 1, duration: 3200, easing: Easing.linear, useNativeDriver: true })),
      Animated.loop(Animated.timing(onda2, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: true })),
      ...BOLHAS.map((b, i) =>
        Animated.loop(
          Animated.sequence([
            Animated.delay(b.atraso),
            Animated.timing(bolhas[i], { toValue: 1, duration: b.dur, easing: Easing.linear, useNativeDriver: true }),
            Animated.timing(bolhas[i], { toValue: 0, duration: 0, useNativeDriver: true }),
          ]),
        ),
      ),
    ];
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [reduzir, onda1, onda2, bolhas]);

  const aguaTranslateY = nivel.interpolate({
    inputRange: [0, 1],
    outputRange: [ALTURA_INTERNA * (1 - NIVEL_MIN), ALTURA_INTERNA * (1 - NIVEL_MAX)],
    extrapolate: 'clamp',
  });
  const ondaFrente = useMemo(() => caminhoOnda(false), []);
  const ondaFundo = useMemo(() => caminhoOnda(true), []);

  // a gota sai da tampa e desce até a superfície (+18 compensa a tampa acima do corpo)
  const quedaGota = Animated.multiply(gota, Animated.add(ySup, 18));

  return (
    // caixa já no tamanho ampliado (para o layout da tela reservar o espaço certo);
    // dentro, a garrafa base é ampliada a partir do canto de cima
    <View
      style={{ width: 150 * k, height: ALTURA_TOTAL_BASE * k }}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Garrafa de água, ${Math.round(Math.min(progresso, 1) * 100)}% da meta`}
    >
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 150,
          height: ALTURA_TOTAL_BASE,
          transform: [{ translateX: (150 * (k - 1)) / 2 }, { translateY: (ALTURA_TOTAL_BASE * (k - 1)) / 2 }, { scale: k }],
        }}
      >
        <Animated.View style={{ transform: [{ scale: pulso }] }}>
          <Tampa />

          <View style={styles.corpo}>
            <Animated.View style={[styles.agua, { transform: [{ translateY: aguaTranslateY }] }]}>
              {/* superfície: duas ondas (a de trás mais clara), agitadas ao registrar */}
              <Animated.View
                style={[
                  styles.ondas,
                  { transform: [{ translateY: ONDA_ALT / 2 }, { scaleY: agito }, { translateY: -ONDA_ALT / 2 }] },
                ]}
              >
                <Animated.View
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      width: ONDA_LARG,
                      transform: [{ translateX: onda2.interpolate({ inputRange: [0, 1], outputRange: [-LARGURA_INTERNA, 0] }) }],
                    },
                  ]}
                >
                  <Svg width={ONDA_LARG} height={ONDA_ALT}>
                    <Path d={ondaFundo} fill={AGUA_CLARA} opacity={0.6} />
                  </Svg>
                </Animated.View>
                <Animated.View
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      width: ONDA_LARG,
                      transform: [{ translateX: onda1.interpolate({ inputRange: [0, 1], outputRange: [0, -LARGURA_INTERNA] }) }],
                    },
                  ]}
                >
                  <Svg width={ONDA_LARG} height={ONDA_ALT}>
                    <Path d={ondaFrente} fill={AGUA} />
                  </Svg>
                </Animated.View>
              </Animated.View>

              {/* bolhas */}
              {!reduzir &&
                BOLHAS.map((b, i) => (
                  <Animated.View
                    key={i}
                    style={[
                      styles.bolha,
                      {
                        left: b.x * LARGURA_INTERNA,
                        width: b.t,
                        height: b.t,
                        borderRadius: b.t / 2,
                        opacity: bolhas[i].interpolate({ inputRange: [0, 0.1, 0.8, 1], outputRange: [0, 0.85, 0.7, 0] }),
                        transform: [
                          { translateY: bolhas[i].interpolate({ inputRange: [0, 1], outputRange: [0, -(120 + b.t * 12)] }) },
                          { translateX: bolhas[i].interpolate({ inputRange: [0, 1], outputRange: [0, i % 2 ? 6 : -6] }) },
                        ],
                      },
                    ]}
                  />
                ))}
            </Animated.View>

            {/* anel e respingos onde a gota caiu */}
            <Animated.View
              pointerEvents="none"
              style={[
                styles.anel,
                {
                  top: -7,
                  opacity: anel.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, 1, 0] }),
                  transform: [{ translateY: ySup }, { scale: anel.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1.6] }) }],
                },
              ]}
            />
            {RESPINGOS.map((dx, i) => (
              <Animated.View
                key={i}
                pointerEvents="none"
                style={[
                  styles.respingo,
                  {
                    top: -4,
                    opacity: respingo.interpolate({ inputRange: [0, 0.05, 0.7, 1], outputRange: [0, 1, 1, 0] }),
                    transform: [
                      { translateY: ySup },
                      { translateX: respingo.interpolate({ inputRange: [0, 1], outputRange: [0, dx * 1.5] }) },
                      { translateY: respingo.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -26, 4] }) },
                    ],
                  },
                ]}
              />
            ))}

            {/* marcas de 25/50/75%: acendem quando a água passa */}
            {MARCAS.map((m, i) => {
              const ok = progresso >= m;
              return (
                <Animated.View
                  key={m}
                  pointerEvents="none"
                  style={[styles.marca, { bottom: alturaDoNivel(m) - 6, transform: [{ scale: marcas[i] }] }]}
                >
                  <View style={[styles.marcaTraco, ok && styles.marcaTracoOk]} />
                  <Animated.Text style={[styles.marcaTexto, ok && styles.marcaTextoOk]}>{Math.round(m * 100)}%</Animated.Text>
                </Animated.View>
              );
            })}

            {/* reflexo no vidro */}
            <LinearGradient
              pointerEvents="none"
              colors={['rgba(255,255,255,0.55)', 'rgba(255,255,255,0)']}
              style={styles.reflexo}
            />
          </View>

          {/* gota caindo da tampa até a superfície (fora do corpo para não ser cortada no topo) */}
          {!reduzir && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.gota,
                {
                  opacity: gota.interpolate({ inputRange: [0, 0.15, 0.92, 1], outputRange: [0, 1, 1, 0] }),
                  transform: [
                    { translateY: quedaGota },
                    { scale: gota.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.6, 1, 0.9] }) },
                  ],
                },
              ]}
            >
              <Svg width={22} height={28} viewBox="0 0 22 28">
                <Path
                  d="M11 1 C11 1 2 12 2 18 a9 9 0 0 0 18 0 C20 12 11 1 11 1Z"
                  fill={AGUA}
                  stroke="#2F7FD6"
                  strokeWidth={1.5}
                />
                <Ellipse cx={8} cy={17} rx={2} ry={3} fill="#FFFFFF" opacity={0.6} />
              </Svg>
            </Animated.View>
          )}
        </Animated.View>
      </View>
    </View>
  );
}

/** tampa esportiva: base de rosca com ranhuras, bico verde-claro e alça */
function Tampa() {
  const ranhuras = [20, 28, 36, 44, 52, 60];
  return (
    <View style={styles.tampa} pointerEvents="none">
      <Svg width={80} height={52} viewBox="0 -6 80 52">
        <Path
          d="M50 22 C64 22 70 8 58 4 C50 2 46 10 44 16"
          fill="none"
          stroke={colors.primaryDark}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Rect x={31} y={4} width={18} height={16} rx={6} fill={colors.primary} />
        <Rect x={34} y={1} width={12} height={6} rx={3} fill={colors.primaryShadow} />
        <Rect x={10} y={16} width={60} height={30} rx={9} fill={colors.primaryDark} />
        {ranhuras.map((x) => (
          <Rect key={x} x={x - 1.5} y={27} width={3} height={15} rx={1.5} fill="#123024" />
        ))}
        <Rect x={16} y={19} width={18} height={3} rx={1.5} fill="#FFFFFF" opacity={0.35} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  tampa: { alignItems: 'center', marginBottom: -6, zIndex: 2 },
  corpo: {
    width: LARGURA,
    height: ALTURA,
    borderRadius: 32,
    backgroundColor: VIDRO,
    overflow: 'hidden',
    borderWidth: BORDA,
    borderColor: CONTORNO,
  },
  // bloco de altura fixa, colado embaixo; o nível é só o deslocamento vertical
  agua: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: ALTURA_INTERNA,
    backgroundColor: AGUA,
  },
  // as ondas ficam metade acima do topo do bloco de água
  ondas: { position: 'absolute', left: 0, top: -ONDA_ALT / 2, width: LARGURA_INTERNA, height: ONDA_ALT, overflow: 'hidden' },
  bolha: { position: 'absolute', bottom: 6, backgroundColor: 'rgba(255,255,255,0.65)' },
  anel: {
    position: 'absolute',
    left: LARGURA_INTERNA / 2 - 30,
    width: 60,
    height: 14,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  respingo: {
    position: 'absolute',
    left: LARGURA_INTERNA / 2 - 5,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AGUA,
  },
  marca: { position: 'absolute', right: 10, flexDirection: 'row', alignItems: 'center', gap: 4 },
  marcaTraco: { width: 14, height: 3, borderRadius: 2, backgroundColor: CONTORNO },
  marcaTracoOk: { backgroundColor: '#FFFFFF', width: 20 },
  marcaTexto: { fontSize: 10, fontFamily: typography.bold, color: colors.primaryShadow },
  marcaTextoOk: { color: '#FFFFFF' },
  reflexo: { position: 'absolute', left: 14, top: 20, width: 12, height: 180, borderRadius: 8 },
  gota: { position: 'absolute', top: 30, alignSelf: 'center', zIndex: 3 },
});
