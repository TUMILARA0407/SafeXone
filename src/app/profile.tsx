import { router } from 'expo-router';
import * as Linking from 'expo-linking';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, Icon, MainLayout, SectionTitle } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

export default function ProfileScreen() {
  const { profiles, activeProfileId, selectProfile, profileComplete: profileReady, personal, contacts, location, sharingEnabled } = useSafexoneState();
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
          <SectionTitle>Mock users</SectionTitle>
          <Text style={styles.profileHint}>Switch between sample accounts. Each has separate safety details.</Text>
          <View style={styles.profilesGrid}>
            {profiles.map((profile) => {
              const selected = profile.id === activeProfileId;
              const name = `${profile.personal.first} ${profile.personal.last}`.trim();
              return (
                <Pressable
                  key={profile.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${name}${selected ? ', selected' : ', switch profile'}`}
                  accessibilityState={{ selected }}
                  onPress={() => selectProfile(profile.id)}
                  style={({ pressed }) => [styles.profileOption, selected && styles.profileOptionSelected, pressed && styles.profilePressed]}
                >
                  <View style={[styles.profileAvatar, selected && styles.profileAvatarSelected]}>
                    <Text style={[styles.profileInitials, selected && styles.profileInitialsSelected]}>{profile.personal.first.charAt(0)}{profile.personal.last.charAt(0)}</Text>
                  </View>
                  <Text style={styles.profileName} numberOfLines={1}>{name || 'Unnamed user'}</Text>
                  <Text style={[styles.profileStatus, profile.complete && styles.profileStatusComplete]}>{profile.complete ? 'Ready' : 'Set up'}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.sampleNote}>Fictional demo data · changes last for this session only.</Text>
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
            <InfoRow icon="share" label="Live location" value={sharingEnabled ? 'On · while using the app' : 'Off · optional'} complete={sharingEnabled} onPress={() => router.push('/share')} />
            <View style={styles.divider} />
            <InfoRow icon="bell" label="Safety notifications" value="Preview only · not enabled" onPress={() => Alert.alert('Safety notifications', 'Notifications are not connected in this prototype, so SafeXone does not request notification permission.')} />
            <View style={styles.divider} />
            <InfoRow icon="shield" label="Privacy & permissions" value="Review data use and device access" onPress={() => Alert.alert(
              'Privacy & permissions',
              'Live location is optional and used only while enabled and SafeXone is open. It is not sent to trusted contacts or a SafeXone server in this prototype. Map providers (Apple, Google, or OpenStreetMap) may receive requests centered near your location. Profile and trusted-contact details are fictional demo data kept in memory for this session. Camera, contacts, and notification permissions are not requested because those features are not connected.',
              [
                { text: 'Close', style: 'cancel' },
                { text: 'Open device settings', onPress: openDeviceSettings },
              ],
            )} />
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

function openDeviceSettings() {
  void Linking.openSettings().catch((error) => {
    Alert.alert('Could not open device settings', error instanceof Error ? error.message : 'Open your device settings to manage SafeXone permissions.');
  });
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
  profileHint: { color: C.muted, fontSize: 13, lineHeight: 18, marginTop: -5, marginBottom: 12 },
  profilesGrid: { flexDirection: 'row', gap: 9 },
  profileOption: { flex: 1, minWidth: 0, alignItems: 'center', backgroundColor: C.white, borderRadius: 16, borderWidth: 1, borderColor: 'transparent', paddingVertical: 13, paddingHorizontal: 5 },
  profileOptionSelected: { borderColor: C.red, backgroundColor: C.redSoft },
  profilePressed: { opacity: 0.72 },
  profileAvatar: { width: 38, height: 38, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: C.blueSoft },
  profileAvatarSelected: { backgroundColor: C.red },
  profileInitials: { color: C.blue, fontSize: 13, fontWeight: '800' },
  profileInitialsSelected: { color: C.white },
  profileName: { width: '100%', color: C.ink, fontSize: 11, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  profileStatus: { color: C.muted, fontSize: 10, marginTop: 3 },
  profileStatusComplete: { color: C.green, fontWeight: '700' },
  sampleNote: { color: C.muted, fontSize: 11, marginTop: 8 },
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
