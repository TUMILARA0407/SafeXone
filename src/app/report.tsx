import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, Field, Icon, MainLayout, MapPreview, PrimaryButton } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

const categories = [
  { label: 'Medical', icon: 'medical' },
  { label: 'Fire', icon: 'fire' },
  { label: 'Crime', icon: 'crime' },
  { label: 'Accident', icon: 'accident' },
];

export default function ReportScreen() {
  const { currentLocation } = useSafexoneState();
  const params = useLocalSearchParams<{ type?: string }>();
  const initialType = typeof params.type === 'string' && categories.some((item) => item.label === params.type) ? params.type : 'Medical';
  const [type, setType] = useState(initialType);
  const [details, setDetails] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);

  return (
    <MainLayout>
      <AppScreen contentStyle={styles.content}>
        <View style={styles.titleRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back to home" onPress={() => router.replace('/')} style={styles.backButton}><Icon name="back" size={20} /></Pressable>
          <Text style={styles.title}>Report emergency</Text>
        </View>

        <Text style={styles.label}>What is happening?</Text>
        <View style={styles.chips}>
          {categories.map((item) => {
            const active = item.label === type;
            return (
              <Pressable key={item.label} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setType(item.label)} style={[styles.chip, active && styles.chipActive]}>
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{item.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.mapCard}>
          <MapPreview compact coordinate={currentLocation ? {
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
            accuracy: currentLocation.coords.accuracy,
          } : null} />
          <View style={styles.locationInfo}>
            <Text style={styles.locationTitle}>Your location</Text>
            <Text style={styles.locationSub}>
              {currentLocation
                ? `Live GPS · ${currentLocation.coords.latitude.toFixed(5)}, ${currentLocation.coords.longitude.toFixed(5)}`
                : 'Enable live location on Share to show your position'}
            </Text>
          </View>
        </View>

        <View style={styles.details}>
          <Field label="Add details (optional)" placeholder="Describe what is happening" value={details} onChangeText={setDetails} multiline />
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={photoAdded ? 'Remove demo photo attachment' : 'Add a demo photo attachment'} onPress={() => setPhotoAdded((current) => !current)} style={styles.photoButton}>
          <Icon name="camera" size={21} />
          <Text style={styles.photoText}>{photoAdded ? 'Remove photo' : 'Add photo'}</Text>
          {photoAdded ? <Icon name="close" size={18} color={C.muted} /> : null}
        </Pressable>
        {photoAdded ? <View style={styles.photoPreview}><Icon name="camera" color={C.green} size={18} /><Text style={styles.photoPreviewText}>Demo photo attached · no image uploaded</Text></View> : null}

        <Text style={styles.note}>Prototype preview · this report will not be sent to emergency services.</Text>
        <PrimaryButton label="Preview report" onPress={() => router.push({ pathname: '/responder', params: { type } })} style={styles.sendButton} />
      </AppScreen>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 14, paddingBottom: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  backButton: { height: 44, width: 44, borderRadius: 24, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  title: { color: C.ink, fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  label: { color: C.ink, fontSize: 15, fontWeight: '700', marginBottom: 11 },
  chips: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  chip: { flex: 1, minHeight: 44, paddingHorizontal: 3, borderRadius: 22, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  chipActive: { backgroundColor: C.red, borderColor: C.red },
  chipText: { fontSize: 12, color: C.ink, fontWeight: '700' },
  chipTextActive: { color: C.white },
  mapCard: { overflow: 'hidden', borderRadius: 18, backgroundColor: C.white, marginBottom: 20 },
  locationInfo: { paddingHorizontal: 15, paddingVertical: 11 },
  locationTitle: { color: C.ink, fontSize: 15, fontWeight: '700' },
  locationSub: { color: C.muted, fontSize: 13, marginTop: 2 },
  details: { marginBottom: 0 },
  photoButton: { minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: -3, marginBottom: 14 },
  photoText: { color: C.ink, fontSize: 16, fontWeight: '700' },
  photoPreview: { minHeight: 42, marginTop: -7, marginBottom: 14, borderRadius: 12, backgroundColor: C.greenSoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  photoPreviewText: { color: C.green, fontSize: 12, fontWeight: '600' },
  note: { color: C.muted, fontSize: 12, lineHeight: 17, textAlign: 'center', marginBottom: 12 },
  sendButton: { marginTop: 'auto' },
});
