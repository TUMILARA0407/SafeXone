import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import type { Region } from 'react-native-maps';
import type { RealLocationMapProps } from './real-location-map.types';

export default function RealLocationMap({ compact = false, coordinate }: RealLocationMapProps) {
  const mapRef = useRef<MapView>(null);
  const latitude = coordinate?.latitude;
  const longitude = coordinate?.longitude;
  const region: Region | null = coordinate ? {
    latitude: coordinate.latitude,
    longitude: coordinate.longitude,
    latitudeDelta: compact ? 0.008 : 0.015,
    longitudeDelta: compact ? 0.008 : 0.015,
  } : null;

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) return;
    mapRef.current?.animateToRegion({
      latitude,
      longitude,
      latitudeDelta: compact ? 0.008 : 0.015,
      longitudeDelta: compact ? 0.008 : 0.015,
    }, 450);
  }, [latitude, longitude, compact]);

  if (!region || !coordinate) {
    return (
      <View style={[styles.map, compact && styles.compact, styles.emptyMap]}>
        <Text style={styles.emptyTitle}>Waiting for your location</Text>
        <Text style={styles.emptyMessage}>Turn on Live location to load the map.</Text>
      </View>
    );
  }

  const accuracyRadius = Math.min(Math.max(coordinate.accuracy ?? 40, 20), 500);

  return (
    <View style={[styles.map, compact && styles.compact]}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={region}
        showsCompass
        showsScale
        loadingEnabled
        toolbarEnabled={false}
      >
        <Circle
          center={coordinate}
          radius={accuracyRadius}
          fillColor="rgba(36, 89, 214, 0.14)"
          strokeColor="rgba(36, 89, 214, 0.45)"
          strokeWidth={1}
        />
        <Marker
          coordinate={coordinate}
          title="You are here"
          description={`GPS accuracy: about ${Math.round(accuracyRadius)} m`}
          pinColor="#E52F20"
        />
      </MapView>
      <View pointerEvents="none" style={styles.liveBadge}>
        <View style={styles.liveDot} />
        <Text style={styles.liveLabel}>LIVE LOCATION</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 270, borderRadius: 18, overflow: 'hidden', backgroundColor: '#E4EBF6' },
  compact: { height: 190 },
  emptyMap: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyTitle: { color: '#17243A', fontSize: 15, fontWeight: '700' },
  emptyMessage: { color: '#69778D', fontSize: 12, marginTop: 5, textAlign: 'center' },
  liveBadge: { position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 18, paddingHorizontal: 11, paddingVertical: 8, backgroundColor: '#FFFFFF' },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#078251' },
  liveLabel: { color: '#17243A', fontSize: 10, fontWeight: '800', letterSpacing: 0.7 },
});
