import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, DemoNote, Icon, MainLayout, SectionTitle } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

const emergencies = [
  { label: 'Medical', icon: 'medical' },
  { label: 'Fire', icon: 'fire' },
  { label: 'Crime', icon: 'crime' },
  { label: 'Accident', icon: 'accident' },
];

export default function HomeScreen() {
  const { sharingEnabled } = useSafexoneState();
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const cancelHold = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setSecondsLeft(null);
  };

  const beginHold = () => {
    if (timer.current) return;
    const startedAt = Date.now();
    setSecondsLeft(3);
    timer.current = setInterval(() => {
      const left = Math.ceil((3000 - (Date.now() - startedAt)) / 1000);
      if (left <= 0) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setSecondsLeft(null);
        router.push('/responder');
      } else {
        setSecondsLeft(left);
      }
    }, 100);
  };

  return (
    <MainLayout>
      <AppScreen contentStyle={styles.content}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>Stay safe</Text>
            <Text style={styles.brand}>Safe<Text style={styles.brandX}>X</Text>one</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => Alert.alert('You’re all caught up', 'New safety alerts will appear here.')} style={styles.bell}>
            <Icon name="bell" size={23} />
          </Pressable>
        </View>

        <View style={styles.sharingPill}>
          <View style={[styles.greenDot, !sharingEnabled && styles.grayDot]} />
          <Text style={[styles.sharingText, !sharingEnabled && styles.sharingOffText]}>{sharingEnabled ? 'Live location is on' : 'Live location is off'}</Text>
        </View>

        <View style={styles.sosWrap}>
          <View style={styles.sosHalo}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Hold for 3 seconds to preview an emergency alert"
              accessibilityHint="Release before the countdown finishes to cancel. This does not contact emergency services."
              onPressIn={beginHold}
              onPressOut={cancelHold}
              style={({ pressed }) => [styles.sosButton, pressed && styles.sosPressed]}
            >
              <Text style={styles.sosTitle}>SOS</Text>
              <Text style={styles.sosCaption}>{secondsLeft === null ? 'Hold for 3 seconds' : `Release to cancel · ${secondsLeft}s`}</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.reassurance}>Preview an emergency alert with your location</Text>
        <View style={styles.emergencySection}>
          <SectionTitle>Report an emergency</SectionTitle>
          <View style={styles.emergencyGrid}>
            {emergencies.map((item) => (
              <Pressable key={item.label} accessibilityRole="button" onPress={() => router.push({ pathname: '/report', params: { type: item.label } })} style={({ pressed }) => [styles.emergencyCard, pressed && styles.cardPressed]}>
                <Icon name={item.icon} color={C.red} size={23} />
                <Text style={styles.emergencyLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.bottomNote}><DemoNote /></View>
      </AppScreen>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 20, paddingBottom: 14, flexGrow: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { fontSize: 15, color: C.muted, letterSpacing: 0.1 },
  brand: { marginTop: 1, color: C.ink, fontSize: 27, lineHeight: 34, fontWeight: '800', letterSpacing: -0.7 },
  brandX: { color: C.red },
  bell: { width: 46, height: 46, borderRadius: 24, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  sharingPill: { alignSelf: 'flex-start', marginTop: 20, height: 37, paddingHorizontal: 14, borderRadius: 20, backgroundColor: C.greenSoft, flexDirection: 'row', alignItems: 'center', gap: 8 },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.green },
  grayDot: { backgroundColor: C.muted },
  sharingText: { color: C.green, fontSize: 14, fontWeight: '600' },
  sharingOffText: { color: C.muted },
  sosWrap: { alignItems: 'center', marginTop: 38 },
  sosHalo: { width: 252, height: 252, borderRadius: 130, backgroundColor: '#FCE1DF', alignItems: 'center', justifyContent: 'center' },
  sosButton: { width: 190, height: 190, borderRadius: 100, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center', shadowColor: '#BD251A', shadowOpacity: 0.22, shadowRadius: 15, shadowOffset: { width: 0, height: 9 }, elevation: 7 },
  sosPressed: { transform: [{ scale: 0.97 }] },
  sosTitle: { color: C.white, fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1 },
  sosCaption: { color: C.white, fontSize: 13, lineHeight: 18, fontWeight: '700', marginTop: 1 },
  reassurance: { textAlign: 'center', color: C.muted, fontSize: 14, marginTop: 18 },
  emergencySection: { marginTop: 38 },
  emergencyGrid: { flexDirection: 'row', gap: 10 },
  emergencyCard: { flex: 1, minHeight: 89, backgroundColor: C.white, borderRadius: 17, justifyContent: 'center', alignItems: 'center', gap: 8 },
  cardPressed: { opacity: 0.74 },
  emergencyLabel: { color: C.ink, fontSize: 13, fontWeight: '700' },
  bottomNote: { flex: 1, minHeight: 38, justifyContent: 'flex-end', paddingTop: 16 },
});
