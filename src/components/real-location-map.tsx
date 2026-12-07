import { StyleSheet, Text, View } from 'react-native';
import type { RealLocationMapProps } from './real-location-map.types';

export default function RealLocationMap({ compact = false }: RealLocationMapProps) {
  return (
    <View style={[styles.map, compact && styles.compact]}>
      <Text style={styles.message}>Live map is available in the SafeXone mobile app.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 270, borderRadius: 18, backgroundColor: '#E4EBF6', alignItems: 'center', justifyContent: 'center', padding: 20 },
  compact: { height: 190 },
  message: { color: '#69778D', fontSize: 13, textAlign: 'center' },
});
