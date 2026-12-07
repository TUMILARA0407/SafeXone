import { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import * as Location from 'expo-location';
import { AppScreen, C, Icon, MainLayout, MapPreview, OutlineButton, PrimaryButton, SectionTitle } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';
const durations = ['1 hour', '8 hours', 'Until I stop'];

export default function ShareScreen() {
  const {
    sharingEnabled: sharing,
    setSharingEnabled,
    shareDuration: duration,
    setShareDuration,
    contacts,
    setContacts,
    currentLocation,
    locationTrackingStatus,
    locationTrackingError,
  } = useSafexoneState();
  const [modalOpen, setModalOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [permissionRequesting, setPermissionRequesting] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const toggleSharing = async (enabled: boolean) => {
    if (enabled) {
      setPermissionRequesting(true);
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== 'granted') {
          setPermissionDenied(true);
          Alert.alert(
            'Location permission needed',
            permission.canAskAgain
              ? 'Allow location access while using SafeXone to show live GPS updates.'
              : 'Enable location access for SafeXone in your device settings to show live GPS updates.',
          );
          return;
        }
        setPermissionDenied(false);
        setSharingEnabled(true);
      } catch (error) {
        Alert.alert('Could not enable location', error instanceof Error ? error.message : 'Please try again.');
      } finally {
        setPermissionRequesting(false);
      }
      return;
    }
    Alert.alert('Pause live location?', 'GPS updates will stop and the current coordinates will be cleared from the app.', [
      { text: 'Keep sharing', style: 'cancel' },
      {
        text: 'Pause location',
        style: 'destructive',
        onPress: () => {
          setPermissionDenied(false);
          setSharingEnabled(false);
        },
      },
    ]);
  };

  const addContact = () => {
    const name = contactName.trim();
    if (!name || contactPhone.replace(/\D/g, '').length < 7) {
      Alert.alert('Complete contact details', 'Add a name and a valid phone number with at least 7 digits.');
      return;
    }
    setContacts((current) => [...current, { name, phone: contactPhone.trim() }]);
    setContactName('');
    setContactPhone('');
    setModalOpen(false);
  };

  return (
    <MainLayout>
      <AppScreen contentStyle={styles.content}>
        <Text style={styles.title}>Share location</Text>
        <View style={styles.liveCard}>
          <View style={styles.liveCopy}>
            <Text style={styles.liveTitle}>Live location</Text>
            <Text style={styles.liveSubtitle}>
              {permissionRequesting
                ? 'Waiting for location permission…'
                : sharing
                  ? 'GPS updates are on this device only'
                  : permissionDenied
                    ? 'Location permission is needed to start'
                    : 'Location tracking is paused'}
            </Text>
          </View>
          <Switch
            value={sharing}
            onValueChange={toggleSharing}
            disabled={permissionRequesting}
            trackColor={{ false: '#CDD3DC', true: C.green }}
            thumbColor={C.white}
            style={{ marginTop: 20 }}
            accessibilityLabel="Toggle live device location"
          />
        </View>

        <MapPreview coordinate={currentLocation ? {
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          accuracy: currentLocation.coords.accuracy,
        } : null} />

        <View accessibilityLabel="Live device location" style={styles.locationCard}>
          <View style={styles.locationHeading}>
            <View style={styles.locationIcon}><Icon name="pin" color={C.red} size={22} /></View>
            <View style={styles.locationCopy}>
              <Text style={styles.locationTitle}>Current device location</Text>
              <Text style={styles.locationStatus}>
                {locationTrackingStatus === 'tracking'
                  ? 'Live GPS fix'
                  : locationTrackingStatus === 'starting'
                    ? 'Getting a GPS fix…'
                    : locationTrackingStatus === 'paused'
                      ? 'Updates resume when the app is open'
                      : locationTrackingStatus === 'error'
                        ? locationTrackingError || 'Could not get a GPS fix'
                        : permissionDenied
                          ? 'Location access was not granted'
                          : 'Enable live location to get coordinates'}
              </Text>
            </View>
          </View>
          {currentLocation ? (
            <View style={styles.coordinateDetails}>
              <Text selectable style={styles.coordinates}>
                {currentLocation.coords.latitude.toFixed(5)}, {currentLocation.coords.longitude.toFixed(5)}
              </Text>
              <Text style={styles.accuracy}>
                Accuracy ±{Math.round(currentLocation.coords.accuracy ?? 0)} m · Updated {new Date(currentLocation.timestamp).toLocaleTimeString()}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.durationSection}>
          <SectionTitle>Duration preview</SectionTitle>
          <View style={styles.durationRow}>
            {durations.map((value) => {
              const selected = value === duration;
              return (
                <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setShareDuration(value)} style={[styles.durationPill, selected && styles.durationPillSelected]}>
                  <Text style={[styles.durationText, selected && styles.durationTextSelected]}>{value}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.contactsSection}>
          <SectionTitle>Trusted contacts</SectionTitle>
          <View style={styles.contactsCard}>
            {contacts.map((contact, index) => (
              <View key={`${contact.name}-${index}`} style={[styles.contactRow, index < contacts.length - 1 && styles.contactBorder]}>
                <View style={styles.avatar}><Text style={styles.avatarLetter}>{contact.name.slice(0, 1).toUpperCase()}</Text></View>
                <View style={styles.contactCopy}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone || 'Add a phone number in your profile'}</Text>
                </View>
                <Text style={styles.contactStatus}>Saved</Text>
              </View>
            ))}
          </View>
        </View>

        <OutlineButton label="Add contact" icon="plus" onPress={() => setModalOpen(true)} style={styles.addButton} />
        <Text style={styles.note}>Live GPS is shown only in this app while it is open. It is not sent to trusted contacts; duration options are a preview.</Text>
      </AppScreen>

      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalTitleRow}>
              <Text style={styles.modalTitle}>Add trusted contact</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => setModalOpen(false)} style={styles.closeButton}><Icon name="close" color={C.muted} /></Pressable>
            </View>
            <Text style={styles.modalLabel}>Full name</Text>
            <TextInput accessibilityLabel="Full name" value={contactName} onChangeText={setContactName} placeholder="Contact name" placeholderTextColor="#929BA8" style={styles.modalInput} returnKeyType="next" />
            <Text style={[styles.modalLabel, styles.phoneLabel]}>Mobile number</Text>
            <TextInput accessibilityLabel="Mobile number" value={contactPhone} onChangeText={setContactPhone} placeholder="+234 81 0000 0000" placeholderTextColor="#929BA8" keyboardType="phone-pad" style={styles.modalInput} returnKeyType="done" onSubmitEditing={addContact} />
            <PrimaryButton label="Add contact" onPress={addContact} style={styles.modalButton} />
          </View>
        </View>
      </Modal>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 20, gap: 18, paddingBottom: 22 },
  title: { color: C.ink, fontSize: 23, fontWeight: '800', letterSpacing: -0.5, marginBottom: -2 },
  liveCard: { minHeight: 76, borderRadius: 18, paddingHorizontal: 15, backgroundColor: C.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  liveCopy: { flex: 1, paddingRight: 12 },
  liveTitle: { color: C.white, fontSize: 16, fontWeight: '700' },
  liveSubtitle: { color: '#C4CBD5', fontSize: 13, marginTop: 3 },
  locationCard: { minHeight: 116, borderRadius: 18, padding: 16, backgroundColor: C.white },
  locationHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  locationIcon: { width: 42, height: 42, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: C.redSoft },
  locationCopy: { flex: 1 },
  locationTitle: { color: C.ink, fontSize: 15, fontWeight: '700' },
  locationStatus: { color: C.muted, fontSize: 12, lineHeight: 17, marginTop: 3 },
  coordinateDetails: { marginLeft: 54, marginTop: 11 },
  coordinates: { color: C.ink, fontSize: 16, fontWeight: '700', fontVariant: ['tabular-nums'] },
  accuracy: { color: C.muted, fontSize: 11, marginTop: 4 },
  durationSection: { marginTop: 2 },
  durationRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  durationPill: { minHeight: 44, paddingHorizontal: 15, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  durationPillSelected: { backgroundColor: C.ink, borderColor: C.ink },
  durationText: { color: C.ink, fontSize: 13, fontWeight: '700' },
  durationTextSelected: { color: C.white },
  contactsSection: { marginTop: 1 },
  contactsCard: { borderRadius: 18, backgroundColor: C.white, overflow: 'hidden' },
  contactRow: { minHeight: 70, paddingHorizontal: 17, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 12 },
  contactBorder: { borderBottomWidth: 1, borderBottomColor: '#EDF0F3' },
  avatar: { height: 38, width: 38, borderRadius: 20, backgroundColor: C.blueSoft, alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { color: C.blue, fontSize: 16, fontWeight: '800' },
  contactName: { flex: 1, color: C.ink, fontSize: 15, fontWeight: '700' },
  contactCopy: { flex: 1 },
  contactPhone: { color: C.muted, fontSize: 12, letterSpacing: 0.2, marginTop: 3 },
  contactStatus: { color: C.green, fontSize: 13, fontWeight: '700' },
  paused: { color: C.muted },
  addButton: { marginTop: 0 },
  note: { color: C.muted, textAlign: 'center', fontSize: 11, lineHeight: 16 },
  modalBackdrop: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: 'rgba(18,27,42,0.38)' },
  modalCard: { backgroundColor: C.white, borderRadius: 22, padding: 22 },
  modalTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  modalTitle: { color: C.ink, fontSize: 19, fontWeight: '800' },
  closeButton: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' },
  modalLabel: { color: C.ink, fontSize: 13, fontWeight: '700', marginBottom: 8 },
  phoneLabel: { marginTop: 16 },
  modalInput: { minHeight: 52, borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingHorizontal: 16, color: C.ink, fontSize: 16 },
  modalButton: { marginTop: 18 },
});
