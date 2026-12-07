import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { SafexoneStateProvider } from "../components/safexone-state";
import { C, Icon } from "../components/safexone-ui";

export default function RootLayout() {
  return (
    <SafexoneStateProvider>
      <View style={styles.root}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#EDF2EF' } }} />
        <StartupIntro />
      </View>
    </SafexoneStateProvider>
  );
}

function StartupIntro() {
  const [visible, setVisible] = useState(true);
  const [overlayOpacity] = useState(() => new Animated.Value(1));
  const [logoOpacity] = useState(() => new Animated.Value(0));
  const [logoScale] = useState(() => new Animated.Value(0.72));
  const [brandOpacity] = useState(() => new Animated.Value(0));
  const [brandOffset] = useState(() => new Animated.Value(12));

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.parallel([
        Animated.parallel([
          Animated.timing(logoOpacity, { toValue: 1, duration: 420, useNativeDriver: true }),
          Animated.spring(logoScale, { toValue: 1, damping: 14, stiffness: 150, mass: 0.8, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.delay(180),
          Animated.parallel([
            Animated.timing(brandOpacity, { toValue: 1, duration: 420, useNativeDriver: true }),
            Animated.timing(brandOffset, { toValue: 0, duration: 420, useNativeDriver: true }),
          ]),
        ]),
      ]),
      Animated.delay(700),
      Animated.timing(overlayOpacity, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]);

    animation.start(({ finished }) => {
      if (finished) setVisible(false);
    });

    return () => animation.stop();
  }, [brandOffset, brandOpacity, logoOpacity, logoScale, overlayOpacity]);

  if (!visible) return null;

  return (
    <Animated.View
      accessibilityLabel="SafeXone"
      accessibilityViewIsModal
      accessible
      style={[styles.intro, { opacity: overlayOpacity }]}
    >
      <Animated.View style={[styles.logoBadge, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
        <Icon name="shield" color={C.white} size={48} />
      </Animated.View>
      <Animated.View style={[styles.brandRow, { opacity: brandOpacity, transform: [{ translateY: brandOffset }] }]}>
        <Text style={styles.brand}>Safe</Text>
        <Text style={styles.brandAccent}>X</Text>
        <Text style={styles.brand}>one</Text>
      </Animated.View>
      <Animated.Text style={[styles.tagline, { opacity: brandOpacity }]}>Safety, closer to you.</Animated.Text>
      <Text style={styles.footer}>YOUR SAFETY, ONE TAP AWAY</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  intro: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
    elevation: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.bg,
  },
  logoBadge: {
    width: 96,
    height: 96,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.ink,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginTop: 25 },
  brand: { color: C.ink, fontSize: 36, fontWeight: '800', letterSpacing: -1.4 },
  brandAccent: { color: C.red, fontSize: 36, fontWeight: '800', letterSpacing: -1.4 },
  tagline: { color: C.muted, fontSize: 15, marginTop: 8 },
  footer: {
    position: 'absolute',
    bottom: 56,
    color: C.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
