export type MapCoordinate = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
};

export type RealLocationMapProps = {
  compact?: boolean;
  coordinate: MapCoordinate | null;
};
