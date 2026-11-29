import { createContext, useContext, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

export type SafetyContact = { name: string; phone: string };
export type PersonalInfo = { first: string; last: string; phone: string; birth: string; address: string };
export type HomeLocation = { country: string; city: string; postal: string; address: string; contactAddress: string };

type SafexoneState = {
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
};

const defaultPersonal: PersonalInfo = { first: '', last: '', phone: '', birth: '', address: '' };
const defaultContacts: SafetyContact[] = [
  { name: 'Mum', phone: '' },
  { name: 'Brother', phone: '' },
  { name: 'Roommate', phone: '' },
];
const defaultLocation: HomeLocation = { country: '', city: '', postal: '', address: '', contactAddress: '' };

const StateContext = createContext<SafexoneState | null>(null);

export function SafexoneStateProvider({ children }: { children: ReactNode }) {
  const [personal, setPersonal] = useState(defaultPersonal);
  const [contacts, setContacts] = useState(defaultContacts);
  const [location, setLocation] = useState(defaultLocation);
  const [profileComplete, setProfileComplete] = useState(false);
  const [sharingEnabled, setSharingEnabled] = useState(true);
  const [shareDuration, setShareDuration] = useState('1 hour');

  return (
    <StateContext.Provider value={{
      personal, setPersonal, contacts, setContacts, location, setLocation,
      profileComplete, setProfileComplete, sharingEnabled, setSharingEnabled,
      shareDuration, setShareDuration,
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
