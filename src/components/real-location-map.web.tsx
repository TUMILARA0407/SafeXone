import { createElement } from 'react';
import type { CSSProperties } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { RealLocationMapProps } from './real-location-map.types';

export default function RealLocationMap({ compact = false, coordinate }: RealLocationMapProps) {
  if (!coordinate) {
    return (
      <View style={[styles.map, compact && styles.compact, styles.emptyMap]}>
        <Text style={styles.emptyTitle}>Waiting for your location</Text>
        <Text style={styles.emptyMessage}>Turn on Live location to load the map.</Text>
      </View>
    );
  }

  const span = compact ? 0.008 : 0.015;
  const bounds = [
    coordinate.longitude - span,
    coordinate.latitude - span,
    coordinate.longitude + span,
    coordinate.latitude + span,
  ].map((value) => value.toFixed(6)).join(',');
  const source = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bounds)}&layer=mapnik&marker=${coordinate.latitude},${coordinate.longitude}`;

  return (
    <View style={[styles.map, compact && styles.compact]}>
      {createElement('iframe', {
        title: 'Map showing your current location',
        src: source,
        loading: 'lazy',
        referrerPolicy: 'no-referrer',
        style: iframeStyle,
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 270, borderRadius: 18, overflow: 'hidden', backgroundColor: '#E4EBF6' },
  compact: { height: 190 },
  emptyMap: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyTitle: { color: '#17243A', fontSize: 15, fontWeight: '700' },
  emptyMessage: { color: '#69778D', fontSize: 12, marginTop: 5, textAlign: 'center' },
});

const iframeStyle: CSSProperties = { width: '100%', height: '100%', border: 0 };
