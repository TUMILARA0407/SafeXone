import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, Icon, MainLayout, SectionTitle } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

export default function ProfileScreen() {
  const { profileComplete: profileReady, personal, contacts, location } = useSafexoneState();
  const fullName = `${personal.first} ${personal.last}`.trim();
  const savedContacts = contacts.filter((contact) => contact.name.trim() && contact.phone.replace(/\D/g, '').length >= 7).length;
  const homeAddress = [location.address, location.city].filter(Boolean).join(', ');
  return (
    <MainLayout>
      <AppScreen contentStyle={styles.content}>
        <Text style={styles.title}>Your profile</Text>
        <View style={styles.identityCard}>
          <View style={styles.avatar}><Icon name="profile" color={C.blue} size={32} /></View>
          <View style={styles.identityCopy}>
            <Text style={styles.name}>{fullName || (profileReady ? 'Your profile is ready' : 'Set up your profile')}</Text>
            <Text style={styles.subtitle}>{profileReady ? 'Your details are available for this session.' : 'Add details that can help responders.'}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle>Emergency information</SectionTitle>
          <View style={styles.infoCard}>
            <InfoRow icon="profile" label="Personal information" value={profileReady ? 'Complete' : fullName || 'Not added'} complete={profileReady} onPress={() => router.push('/setup')} />
            <View style={styles.divider} />
            <InfoRow icon="share" label="Trusted contacts" value={`${savedContacts} of 3 complete`} complete={savedContacts === 3} onPress={() => router.push('/setup')} />
            <View style={styles.divider} />
            <InfoRow icon="home" label="Home address" value={homeAddress || 'Not added'} complete={Boolean(homeAddress)} onPress={() => router.push('/setup')} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle>Safety settings</SectionTitle>
          <View style={styles.infoCard}>
            <InfoRow icon="bell" label="Safety notifications" value="On" complete onPress={() => Alert.alert('Safety notifications', 'This setting is a local preview.')} />
            <View style={styles.divider} />
            <InfoRow icon="shield" label="Privacy & permissions" value="Review" onPress={() => Alert.alert('Privacy & permissions', 'Location and privacy settings are not connected in this demo.')} />
          </View>
        </View>

        <Pressable accessibilityRole="button" onPress={() => router.push('/setup')} style={({ pressed }) => [styles.setupButton, pressed && { opacity: 0.8 }]}>
          <Text style={styles.setupButtonText}>{profileReady ? 'Edit safety profile' : 'Complete safety profile'}</Text>
          <Icon name="chevron" color={C.white} size={18} />
        </Pressable>
        <Text style={styles.note}>Prototype preview · details remain in memory for this session only.</Text>
      </AppScreen>
    </MainLayout>
  );
}

function InfoRow({ icon, label, value, complete = false, onPress }: { icon: string; label: string; value: string; complete?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.infoRow, pressed && { opacity: 0.7 }]}>
      <View style={styles.infoIcon}><Icon name={icon} color={C.muted} size={19} /></View>
      <View style={styles.infoCopy}><Text style={styles.infoLabel}>{label}</Text><Text style={[styles.infoValue, complete && styles.completeValue]}>{value}</Text></View>
      <Icon name="chevron" color={C.muted} size={18} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 22, paddingBottom: 18 },
  title: { color: C.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5, marginBottom: 18 },
  identityCard: { flexDirection: 'row', gap: 14, alignItems: 'center', backgroundColor: C.white, borderRadius: 20, padding: 17 },
  avatar: { height: 56, width: 56, borderRadius: 30, backgroundColor: C.blueSoft, alignItems: 'center', justifyContent: 'center' },
  identityCopy: { flex: 1 },
  name: { color: C.ink, fontSize: 17, fontWeight: '800' },
  subtitle: { color: C.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  section: { marginTop: 25 },
  infoCard: { borderRadius: 18, overflow: 'hidden', backgroundColor: C.white, paddingHorizontal: 14 },
  infoRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoIcon: { height: 36, width: 36, borderRadius: 18, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  infoCopy: { flex: 1 },
  infoLabel: { color: C.ink, fontSize: 14, fontWeight: '700' },
  infoValue: { color: C.muted, fontSize: 12, marginTop: 3 },
  completeValue: { color: C.green },
  divider: { height: 1, backgroundColor: '#EDF0F3', marginLeft: 48 },
  setupButton: { marginTop: 26, minHeight: 56, backgroundColor: C.ink, borderRadius: 16, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  setupButtonText: { color: C.white, fontSize: 16, fontWeight: '700' },
  note: { color: C.muted, fontSize: 11, textAlign: 'center', marginTop: 15 },
});
