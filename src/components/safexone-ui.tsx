import { SymbolView } from 'expo-symbols';
import type { AndroidSymbol, SFSymbol } from 'expo-symbols';
import { router, usePathname } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const C = {
  bg: '#EDF2EF',
  white: '#FFFFFF',
  ink: '#17243A',
  muted: '#69778D',
  line: '#DDE2E9',
  red: '#E52F20',
  redSoft: '#FDE7E5',
  green: '#078251',
  greenSoft: '#E4F5EC',
  blue: '#2459D6',
  blueSoft: '#E9F0FF',
  map: '#E4EBF6',
};

const iconNames: Record<string, { ios: SFSymbol; android: AndroidSymbol; web: AndroidSymbol }> = {
  bell: { ios: 'bell', android: 'notifications', web: 'notifications' },
  home: { ios: 'house', android: 'home', web: 'home' },
  report: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  share: { ios: 'location', android: 'location_on', web: 'location_on' },
  profile: { ios: 'person.crop.circle', android: 'person', web: 'person' },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  medical: { ios: 'cross', android: 'medical_services', web: 'medical_services' },
  fire: { ios: 'flame', android: 'local_fire_department', web: 'local_fire_department' },
  crime: { ios: 'shield', android: 'shield', web: 'shield' },
  accident: { ios: 'car.side', android: 'car_crash', web: 'car_crash' },
  pin: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' },
  camera: { ios: 'camera', android: 'photo_camera', web: 'photo_camera' },
  phone: { ios: 'phone', android: 'call', web: 'call' },
  plus: { ios: 'plus', android: 'add', web: 'add' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  shield: { ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' },
  clock: { ios: 'clock', android: 'schedule', web: 'schedule' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
};

export function Icon({ name, color = C.ink, size = 22 }: { name: string; color?: string; size?: number }) {
  const symbol = iconNames[name] ?? iconNames.shield;
  return <SymbolView name={symbol} tintColor={color} size={size} style={{ width: size, height: size }} />;
}

export function AppScreen({ children, scroll = true, contentStyle }: { children: ReactNode; scroll?: boolean; contentStyle?: object }) {
  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safe}>
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.scrollContent, contentStyle]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : children}
    </SafeAreaView>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const activePath = pathname === '/' ? '/' : pathname;
  const items = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'Report', path: '/report', icon: 'report' },
    { label: 'Share', path: '/share', icon: 'share' },
    { label: 'Profile', path: '/profile', icon: 'profile' },
  ];
  return (
    <View style={styles.nav}>
      {items.map((item) => {
        const selected = activePath === item.path;
        return (
          <Pressable key={item.path} accessibilityRole="tab" accessibilityState={{ selected }} onPress={() => router.replace(item.path as never)} style={styles.navItem}>
            <Icon name={item.icon} color={selected ? C.red : C.muted} size={22} />
            <Text style={[styles.navLabel, selected && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <View style={styles.main}>
      <View style={styles.mainContent}>{children}</View>
      <BottomNav />
    </View>
  );
}

export function Header({ title, back = true, right }: { title: string; back?: boolean; right?: ReactNode }) {
  return (
    <View style={styles.header}>
      {back ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.backButton}>
          <Icon name="back" size={20} />
        </Pressable>
      ) : <View style={styles.headerSpacer} />}
      <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
      {right ?? <View style={styles.headerSpacer} />}
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled = false, style }: { label: string; onPress: () => void; disabled?: boolean; style?: object }) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.primary, disabled && styles.disabled, pressed && !disabled && styles.pressed, style]}>
      <Text style={styles.primaryText}>{label}</Text>
    </Pressable>
  );
}

export function OutlineButton({ label, onPress, icon, style }: { label: string; onPress: () => void; icon?: string; style?: object }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.outline, pressed && styles.pressed, style]}>
      {icon ? <Icon name={icon} size={20} /> : null}
      <Text style={styles.outlineText}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, placeholder, value, onChangeText, keyboardType, multiline = false, secureTextEntry = false }: {
  label: string; placeholder: string; value?: string; onChangeText?: (value: string) => void; keyboardType?: 'default' | 'phone-pad' | 'email-address' | 'number-pad'; multiline?: boolean; secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#929BA8"
        keyboardType={keyboardType}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

export function MapPreview({ compact = false }: { compact?: boolean }) {
  return (
    <View accessibilityLabel="Map preview showing your shared location" style={[styles.map, compact && styles.mapCompact]}>
      <View style={styles.mapGrid}>
        {[0, 1, 2, 3, 4, 5, 6].map((col) => <View key={`c${col}`} style={styles.mapColumn} />)}
      </View>
      {[1, 2, 3].map((row) => <View key={`r${row}`} pointerEvents="none" style={[styles.mapRow, { top: `${row * 25}%` }]} />)}
      <View style={styles.mapMarker}><Icon name="pin" color={C.red} size={31} /></View>
    </View>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export function DemoNote() {
  return <Text style={styles.demoNote}>Prototype preview · emergency features are not connected</Text>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  main: { flex: 1, backgroundColor: C.bg },
  mainContent: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 26, flexGrow: 1 },
  header: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  backButton: { height: 44, width: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: C.white, borderRadius: 24 },
  headerTitle: { flex: 1, color: C.ink, fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
  headerSpacer: { width: 44 },
  nav: { flexDirection: 'row', backgroundColor: C.white, borderTopWidth: 1, borderTopColor: '#EDF0F3', paddingTop: 10, paddingBottom: 4 },
  navItem: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', gap: 4 },
  navLabel: { fontSize: 12, lineHeight: 16, color: C.muted, fontWeight: '600' },
  navLabelActive: { color: C.red },
  primary: { minHeight: 56, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: C.red },
  primaryText: { color: C.white, fontSize: 17, fontWeight: '700' },
  outline: { minHeight: 54, paddingHorizontal: 18, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center', borderRadius: 16, borderWidth: 1, borderColor: C.line, backgroundColor: C.white },
  outlineText: { color: C.ink, fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
  fieldWrap: { marginBottom: 18 },
  fieldLabel: { color: C.ink, fontSize: 14, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 52, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, paddingHorizontal: 14, fontSize: 16, color: C.ink },
  multiline: { minHeight: 102, paddingTop: 13 },
  sectionTitle: { color: C.ink, fontSize: 16, fontWeight: '700', marginBottom: 12 },
  map: { height: 156, backgroundColor: C.map, borderRadius: 18, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  mapCompact: { height: 126 },
  mapGrid: { ...StyleSheet.absoluteFill, flexDirection: 'row', justifyContent: 'space-around' },
  mapColumn: { width: 1, height: '100%', backgroundColor: '#FFFFFF', opacity: 0.85 },
  mapRow: { position: 'absolute', width: '100%', height: 1, left: 0, backgroundColor: '#FFFFFF', opacity: 0.85 },
  mapMarker: { height: 48, width: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.92)' },
  demoNote: { color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 17 },
});
