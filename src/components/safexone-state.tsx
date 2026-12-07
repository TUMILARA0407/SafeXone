import { createContext, useContext, useEffect, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { AppState } from 'react-native';
import * as Location from 'expo-location';

export type SafetyContact = { name: string; phone: string };
export type PersonalInfo = { first: string; last: string; phone: string; birth: string; address: string };
export type HomeLocation = { country: string; city: string; postal: string; address: string; contactAddress: string };
export type DemoProfile = {
  id: string;
  personal: PersonalInfo;
  contacts: SafetyContact[];
  location: HomeLocation;
  complete: boolean;
};

type SafexoneState = {
  profiles: DemoProfile[];
  activeProfileId: string;
  selectProfile: (id: string) => void;
  personal: PersonalInfo;
  setPersonal: (value: PersonalInfo) => void;
  contacts: SafetyContact[];
  setContacts: Dispatch<SetStateAction<SafetyContact[]>>;
  location: HomeLocation;
  setLocation: (value: HomeLocation) => void;
  profileComplete: boolean;
  setProfileComplete: (value: boolean) => void;
  sharingEnabled: boolean;
  setSharingEnabled: (value: boolean) => void;
  shareDuration: string;
  setShareDuration: (value: string) => void;
  currentLocation: Location.LocationObject | null;
  locationTrackingStatus: 'off' | 'starting' | 'tracking' | 'paused' | 'error';
  locationTrackingError: string | null;
};

const demoProfiles: DemoProfile[] = [
  {
    id: 'amara',
    personal: { first: 'Amara', last: 'Okafor', phone: '+234 81 7214 6503', birth: '14 / 08 / 1996', address: '1 Demo Street' },
    contacts: [
      { name: 'Chika Okafor', phone: '+234 81 3691 8240' },
      { name: 'Ife Nwosu', phone: '+234 81 5087 1436' },
      { name: 'Tomi Adeyemi', phone: '+234 81 4820 6751' },
    ],
    location: { country: 'Nigeria', city: 'Lagos', postal: '000000', address: '1 Demo Street', contactAddress: '2 Sample Road' },
    complete: true,
  },
  {
    id: 'tunde',
    personal: { first: 'Tunde', last: 'Bello', phone: '+234 81 4367 2805', birth: '22 / 03 / 1992', address: '3 Example Avenue' },
    contacts: [
      { name: 'Sade Bello', phone: '+234 81 7905 3216' },
      { name: 'Emeka Obi', phone: '+234 81 2518 7640' },
      { name: 'Ayo James', phone: '+234 81 6483 0952' },
    ],
    location: { country: 'Nigeria', city: 'Abuja', postal: '000000', address: '3 Example Avenue', contactAddress: '4 Sample Close' },
    complete: true,
  },
  {
    id: 'zara',
    personal: { first: 'Zara', last: 'James', phone: '+234 81 6591 3472', birth: '09 / 11 / 1998', address: '5 Mockup Crescent' },
    contacts: [
      { name: 'Nina James', phone: '+234 81 3194 8576' },
      { name: 'Kola Adebayo', phone: '+234 81 8752 6130' },
      { name: 'Mina Yusuf', phone: '+234 81 2460 9185' },
    ],
    location: { country: 'Nigeria', city: 'Ibadan', postal: '000000', address: '5 Mockup Crescent', contactAddress: '6 Sample Lane' },
    complete: true,
  },
];

const StateContext = createContext<SafexoneState | null>(null);

export function SafexoneStateProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState(demoProfiles);
  const [activeProfileId, setActiveProfileId] = useState(demoProfiles[0].id);
  const [sharingEnabled, setSharingEnabledState] = useState(false);
  const [shareDuration, setShareDuration] = useState('1 hour');
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);
  const [locationTrackingStatus, setLocationTrackingStatus] = useState<SafexoneState['locationTrackingStatus']>('off');
  const [locationTrackingError, setLocationTrackingError] = useState<string | null>(null);
  const [appState, setAppState] = useState(AppState.currentState ?? 'active');
  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0];

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
      if (sharingEnabled) setLocationTrackingStatus(nextState === 'active' ? 'starting' : 'paused');
    });
    return () => subscription.remove();
  }, [sharingEnabled]);

  useEffect(() => {
    if (!sharingEnabled || appState !== 'active') return;

    let active = true;
    let subscription: Location.LocationSubscription | null = null;

    const updateLocation = (location: Location.LocationObject) => {
      if (!active) return;
      setCurrentLocation(location);
      setLocationTrackingStatus('tracking');
    };

    const startTracking = async () => {
      try {
        const permission = await Location.getForegroundPermissionsAsync();
        if (permission.status !== 'granted') {
          throw new Error(permission.canAskAgain
            ? 'Location permission is no longer available. Turn live location off and on to try again.'
            : 'Location permission was denied. Enable it in your device settings to use live location.');
        }

        if (!await Location.hasServicesEnabledAsync()) {
          throw new Error('Turn on Location Services on your device to get a GPS fix.');
        }

        subscription = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 10, timeInterval: 5000 },
          updateLocation,
          (reason) => {
            if (!active) return;
            subscription?.remove();
            setCurrentLocation(null);
            setLocationTrackingError(reason);
            setLocationTrackingStatus('error');
          },
        );
        if (!active) subscription.remove();
      } catch (error) {
        if (!active) return;
        setCurrentLocation(null);
        setLocationTrackingError(error instanceof Error ? error.message : 'Unable to read the device location.');
        setLocationTrackingStatus('error');
      }
    };

    void startTracking();
    return () => {
      active = false;
      subscription?.remove();
    };
  }, [appState, sharingEnabled]);

  const setSharingEnabled = (enabled: boolean) => {
    if (enabled) {
      setCurrentLocation(null);
      setLocationTrackingStatus('starting');
      setLocationTrackingError(null);
    } else {
      setCurrentLocation(null);
      setLocationTrackingStatus('off');
      setLocationTrackingError(null);
    }
    setSharingEnabledState(enabled);
  };

  const updateActiveProfile = (update: Partial<DemoProfile>) => {
    setProfiles((current) => current.map((profile) => (
      profile.id === activeProfileId ? { ...profile, ...update } : profile
    )));
  };

  const setContacts: Dispatch<SetStateAction<SafetyContact[]>> = (value) => {
    setProfiles((current) => current.map((profile) => {
      if (profile.id !== activeProfileId) return profile;
      return {
        ...profile,
        contacts: typeof value === 'function' ? value(profile.contacts) : value,
      };
    }));
  };

  return (
    <StateContext.Provider value={{
      profiles,
      activeProfileId,
      selectProfile: (id) => {
        if (profiles.some((profile) => profile.id === id)) setActiveProfileId(id);
      },
      personal: activeProfile.personal,
      setPersonal: (value) => updateActiveProfile({ personal: value }),
      contacts: activeProfile.contacts,
      setContacts,
      location: activeProfile.location,
      setLocation: (value) => updateActiveProfile({ location: value }),
      profileComplete: activeProfile.complete,
      setProfileComplete: (value) => updateActiveProfile({ complete: value }),
      sharingEnabled,
      setSharingEnabled,
      shareDuration,
      setShareDuration,
      currentLocation,
      locationTrackingStatus,
      locationTrackingError,
    }}>
      {children}
    </StateContext.Provider>
  );
}

export function useSafexoneState() {
  const state = useContext(StateContext);
  if (!state) throw new Error('useSafexoneState must be used within SafexoneStateProvider');
  return state;
}
