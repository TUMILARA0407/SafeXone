import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { AppScreen, C, Icon, MapPreview, OutlineButton, PrimaryButton } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

const reportTypes = ['Medical', 'Fire', 'Crime', 'Accident'] as const;
type ReportType = (typeof reportTypes)[number] | 'Emergency';

export default function ResponderScreen() {
  const params = useLocalSearchParams<{ type?: string }>();
  const incidentType = typeof params.type === 'string'
    ? reportTypes.find((type) => type === params.type) ?? 'Emergency'
    : 'Emergency';
  const {
    sharingEnabled,
    setSharingEnabled,
    currentLocation,
    locationTrackingStatus,
    locationTrackingError,
  } = useSafexoneState();
  const [permissionRequesting, setPermissionRequesting] = useState(false);

  const toggleSharing = async (enabled: boolean) => {
    if (enabled) {
      setPermissionRequesting(true);
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== 'granted') {
          Alert.alert(
            'Location permission needed',
            permission.canAskAgain
              ? 'Allow location access while using SafeXone to show live GPS updates.'
              : 'Enable location access for SafeXone in your device settings to show live GPS updates.',
          );
          return;
        }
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
      { text: 'Pause location', style: 'destructive', onPress: () => setSharingEnabled(false) },
    ]);
  };

  const locationDescription = permissionRequesting
    ? 'Waiting for location permission…'
    : locationTrackingStatus === 'tracking'
      ? 'Live location is on'
      : locationTrackingStatus === 'starting'
        ? 'Getting a GPS fix…'
        : locationTrackingStatus === 'paused'
          ? 'Updates resume when the app is open'
          : locationTrackingStatus === 'error'
            ? locationTrackingError || 'Live location is unavailable'
            : 'Turn on to share your GPS location';

  return (
    <AppScreen contentStyle={styles.content}>
      <View style={styles.map}>
        <MapPreview
          coordinate={
            currentLocation
              ? {
                  latitude: currentLocation.coords.latitude,
                  longitude: currentLocation.coords.longitude,
                  accuracy: currentLocation.coords.accuracy,
                }
              : null
          }
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.mapBack}
        >
          <Icon name="back" size={20} />
        </Pressable>
      </View>

      <View style={styles.sheet}>
        <View style={styles.demoBanner}>
          <Icon name="shield" color={C.red} size={17} />
          <Text style={styles.demoBannerText}>
            SIMULATED {incidentType.toUpperCase()} ALERT · no responder
            contacted
          </Text>
        </View>
        <View style={styles.headingRow}>
          <View style={styles.headingCopy}>
            <Text style={styles.title}>Help is on the way</Text>
            <Text style={styles.subtitle}>Time estimate · about 7 min</Text>
          </View>
          <View style={styles.eta}>
            <Text style={styles.etaText}>7 min</Text>
          </View>
        </View>

        <View style={styles.liveCard}>
          <View style={styles.liveCopy}>
            <Text style={styles.liveTitle}>Live location</Text>
            <Text style={styles.liveSubtitle}>{locationDescription}</Text>
          </View>
          <Switch
            value={sharingEnabled}
            onValueChange={toggleSharing}
            disabled={permissionRequesting}
            trackColor={{ false: "#CDD3DC", true: C.green }}
            thumbColor={C.white}
            style={{ marginTop: 20 }}
            accessibilityLabel="Toggle live device location"
          />
        </View>

        <View style={styles.timeline}>
          <TimelineItem
            title="Report received"
            description="Just now"
            status="done"
          />
          <TimelineItem
            title="Responder assigned"
            description={getResponderAssignment(incidentType)}
            status="done"
          />
          <TimelineItem
            title="On the way"
            description={
              sharingEnabled ? locationDescription : "Live location is off"
            }
            status="active"
          />
          <TimelineItem title="Arrived" description="" status="upcoming" last />
        </View>

        <Text style={styles.note}>
          Prototype preview · status updates are examples only.
        </Text>
        <View style={styles.actions}>
          <PrimaryButton
            label="Call responder"
            onPress={() =>
              Alert.alert(
                "Call responder",
                "Phone calls are not connected in this prototype.",
              )
            }
            style={styles.callButton}
          />
          <OutlineButton
            label="Cancel"
            onPress={() =>
              Alert.alert(
                "Cancel demo alert?",
                "This will close the local alert preview.",
                [
                  { text: "Keep preview", style: "cancel" },
                  {
                    text: "Cancel alert",
                    style: "destructive",
                    onPress: () => router.replace("/"),
                  },
                ],
              )
            }
            style={styles.cancelButton}
          />
        </View>
      </View>
    </AppScreen>
  );
}

function getResponderAssignment(type: ReportType) {
  switch (type) {
    case 'Medical':
      return 'Unit 4, Medical';
    case 'Fire':
      return 'Unit 4, Fire';
    case 'Crime':
      return 'Unit 4, Crime';
    case 'Accident':
      return 'Unit 4, Accident';
    case 'Emergency':
      return 'Unit 4, General response';
  }
}

function TimelineItem({ title, description, status, last = false }: { title: string; description: string; status: 'done' | 'active' | 'upcoming'; last?: boolean }) {
  const color = status === 'done' ? C.green : status === 'active' ? C.blue : '#E2E6EC';
  return (
    <View style={styles.timelineItem}>
      <View style={styles.track}>
        <View style={[styles.timelineDot, { backgroundColor: status === 'active' ? C.white : color, borderColor: color, borderWidth: status === 'active' ? 4 : 0 }]}>
          {status === 'done' ? <Icon name="check" color={C.white} size={14} /> : null}
        </View>
        {!last ? <View style={[styles.timelineLine, { backgroundColor: status === 'done' ? '#B7DCCB' : '#E2E6EC' }]} /> : null}
      </View>
      <View style={styles.itemCopy}>
        <Text style={[styles.itemTitle, status === 'upcoming' && styles.upcoming]}>{title}</Text>
        {description ? <Text style={styles.itemDescription}>{description}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 14, flexGrow: 1 },
  map: { height: 270, backgroundColor: C.map, overflow: 'hidden' },
  mapBack: { position: 'absolute', top: 12, left: 18, width: 44, height: 44, borderRadius: 23, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  sheet: { flex: 1, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 6, backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -15 },
  demoBanner: { minHeight: 36, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, borderRadius: 18, backgroundColor: C.redSoft, marginBottom: 14 },
  demoBannerText: { color: C.red, fontSize: 11, fontWeight: '800' },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  headingCopy: { flex: 1, paddingRight: 10 },
  title: { color: C.ink, fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { color: C.muted, fontSize: 15, marginTop: 2 },
  eta: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 22, backgroundColor: C.blueSoft },
  etaText: { color: C.blue, fontSize: 15, fontWeight: '800' },
  liveCard: { minHeight: 76, borderRadius: 18, paddingHorizontal: 15, marginBottom: 14, backgroundColor: '#0B1F3A', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  liveCopy: { flex: 1, paddingRight: 12 },
  liveTitle: { color: C.white, fontSize: 16, fontWeight: '700' },
  liveSubtitle: { color: '#D1D5DB', fontSize: 13, marginTop: 3 },
  timeline: { marginBottom: 12 },
  timelineItem: { minHeight: 48, flexDirection: 'row' },
  track: { width: 36, alignItems: 'center' },
  timelineDot: { height: 25, width: 25, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  timelineLine: { width: 2, flex: 1, minHeight: 16 },
  itemCopy: { paddingTop: 1, paddingBottom: 9 },
  itemTitle: { color: C.ink, fontSize: 15, fontWeight: '700' },
  itemDescription: { color: C.muted, fontSize: 13, marginTop: 1 },
  upcoming: { color: C.muted, fontWeight: '500' },
  note: { color: C.muted, fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 'auto', marginBottom: 10 },
  actions: { flexDirection: 'row', gap: 10 },
  callButton: { flex: 1, minHeight: 54 },
  cancelButton: { minWidth: 104, minHeight: 54 },
});
