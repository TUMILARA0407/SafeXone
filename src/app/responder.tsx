import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, Icon, OutlineButton, PrimaryButton } from '../components/safexone-ui';

export default function ResponderScreen() {
  return (
    <AppScreen contentStyle={styles.content}>
      <View style={styles.map}>
        <View style={styles.mapGrid}>
          {[0, 1, 2, 3, 4, 5, 6].map((key) => <View key={`v${key}`} style={styles.mapVertical} />)}
          {[0, 1, 2, 3].map((key) => <View key={`h${key}`} style={[styles.mapHorizontal, { top: `${(key + 1) * 20}%` }]} />)}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.mapBack}><Icon name="back" size={20} /></Pressable>
        <View style={styles.routeDots}>
          {Array.from({ length: 9 }).map((_, index) => <View key={index} style={[styles.routeDot, { opacity: 0.35 + index * 0.07 }]} />)}
        </View>
        <View style={styles.responderPin}><View style={styles.pinDot} /><Text style={styles.pinLabel}>Responder</Text></View>
        <View style={styles.youPin}><View style={[styles.pinDot, styles.youDot]} /><Text style={styles.pinLabel}>You</Text></View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.demoBanner}>
          <Icon name="shield" color={C.red} size={17} />
          <Text style={styles.demoBannerText}>SIMULATED ALERT · no responder contacted</Text>
        </View>
        <View style={styles.headingRow}>
          <View style={styles.headingCopy}>
            <Text style={styles.title}>Help is on the way</Text>
            <Text style={styles.subtitle}>Demo estimate · about 6 min</Text>
          </View>
          <View style={styles.eta}><Text style={styles.etaText}>6 min</Text></View>
        </View>

        <View style={styles.timeline}>
          <TimelineItem title="Report received" description="Just now" status="done" />
          <TimelineItem title="Responder assigned" description="Unit 4, Medical" status="done" />
          <TimelineItem title="On the way" description="Sharing live location" status="active" />
          <TimelineItem title="Arrived" description="" status="upcoming" last />
        </View>

        <Text style={styles.note}>Prototype preview · status updates are examples only.</Text>
        <View style={styles.actions}>
          <PrimaryButton label="Call responder" onPress={() => Alert.alert('Call responder', 'Phone calls are not connected in this prototype.')} style={styles.callButton} />
          <OutlineButton label="Cancel" onPress={() => Alert.alert('Cancel demo alert?', 'This will close the local alert preview.', [
            { text: 'Keep preview', style: 'cancel' },
            { text: 'Cancel alert', style: 'destructive', onPress: () => router.replace('/') },
          ])} style={styles.cancelButton} />
        </View>
      </View>
    </AppScreen>
  );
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
  mapGrid: { ...StyleSheet.absoluteFill, flexDirection: 'row', justifyContent: 'space-around' },
  mapVertical: { width: 1, backgroundColor: C.white },
  mapHorizontal: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: C.white },
  mapBack: { position: 'absolute', top: 12, left: 18, width: 44, height: 44, borderRadius: 23, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  routeDots: { position: 'absolute', left: '23%', top: '61%', flexDirection: 'row', transform: [{ rotate: '-28deg' }] },
  routeDot: { width: 6, height: 6, borderRadius: 3, marginHorizontal: 4, backgroundColor: C.blue },
  responderPin: { position: 'absolute', left: '14%', top: '67%', alignItems: 'center' },
  youPin: { position: 'absolute', right: '23%', top: '28%', alignItems: 'center' },
  pinDot: { width: 22, height: 22, borderRadius: 12, backgroundColor: C.blue, borderWidth: 3, borderColor: C.white, elevation: 3 },
  youDot: { backgroundColor: C.red },
  pinLabel: { marginTop: 5, color: C.ink, fontSize: 12, fontWeight: '700', backgroundColor: C.white, paddingHorizontal: 10, paddingVertical: 4, overflow: 'hidden', borderRadius: 12 },
  sheet: { flex: 1, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 6, backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -15 },
  demoBanner: { minHeight: 36, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, borderRadius: 18, backgroundColor: C.redSoft, marginBottom: 14 },
  demoBannerText: { color: C.red, fontSize: 11, fontWeight: '800' },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  headingCopy: { flex: 1, paddingRight: 10 },
  title: { color: C.ink, fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { color: C.muted, fontSize: 15, marginTop: 2 },
  eta: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 22, backgroundColor: C.blueSoft },
  etaText: { color: C.blue, fontSize: 15, fontWeight: '800' },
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
