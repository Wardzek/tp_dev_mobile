import * as Location from 'expo-location';

export interface CurrentLocationResult {
  latitude: number;
  longitude: number;
  label: string;
}

export class LocationPermissionError extends Error {}

export async function getCurrentLocationWithLabel(): Promise<CurrentLocationResult> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') {
    throw new LocationPermissionError('Location permission denied by user.');
  }

  const current = await Location.getCurrentPositionAsync({});
  const latitude = current.coords.latitude;
  const longitude = current.coords.longitude;

  const geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
  const firstAddress = geocode[0];
  const label = firstAddress
    ? `${firstAddress.city ?? firstAddress.region ?? 'Unknown area'}`
    : 'Unknown area';

  return { latitude, longitude, label };
}
