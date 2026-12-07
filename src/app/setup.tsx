import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen, C, Field, Icon, PrimaryButton } from '../components/safexone-ui';
import { useSafexoneState } from '../components/safexone-state';

export default function SetupScreen() {
  const [step, setStep] = useState(1);
  const { profiles, activeProfileId, personal: profile, setPersonal, contacts, setContacts, location, setLocation, setProfileComplete } = useSafexoneState();
  const activeProfileName = profiles.find((item) => item.id === activeProfileId);
  const profileName = activeProfileName ? `${activeProfileName.personal.first} ${activeProfileName.personal.last}`.trim() : 'Mock user';

  const changeProfile = (key: keyof typeof profile, value: string) => {
    setProfileComplete(false);
    setPersonal({ ...profile, [key]: value });
  };
  const changeLocation = (key: keyof typeof location, value: string) => {
    setProfileComplete(false);
    setLocation({ ...location, [key]: value });
  };
  const changeContact = (index: number, key: 'name' | 'phone', value: string) => {
    setProfileComplete(false);
    setContacts((current) => current.map((contact, currentIndex) => currentIndex === index ? { ...contact, [key]: value } : contact));
  };

  const continueStep = () => {
    if (step === 1) {
      const missing = [
        ['First name', profile.first], ['Last name', profile.last], ['Mobile number', profile.phone],
        ['Date of birth', profile.birth], ['Address', profile.address],
      ].filter(([, value]) => !value.trim()).map(([label]) => label);
      if (missing.length) {
        Alert.alert('Complete your details', `Please add: ${missing.join(', ')}.`);
        return;
      }
      if (profile.phone.replace(/\D/g, '').length < 7) {
        Alert.alert('Check your mobile number', 'Enter a valid phone number with at least 7 digits.');
        return;
      }
      if (!isValidDate(profile.birth)) {
        Alert.alert('Check your date of birth', 'Use DD / MM / YYYY and enter a real date.');
        return;
      }
    }
    if (step === 2) {
      const incomplete = contacts.some((contact) => !contact.name.trim() || contact.phone.replace(/\D/g, '').length < 7);
      if (incomplete) {
        Alert.alert('Complete your trusted contacts', 'Add a name and a valid phone number for all 3 contacts.');
        return;
      }
    }
    setStep((current) => current + 1);
  };

  const createProfile = () => {
    const missing = [
      ['Country', location.country], ['City', location.city], ['House address', location.address],
    ].filter(([, value]) => !value.trim()).map(([label]) => label);
    if (missing.length) {
      Alert.alert('Complete your address', `Please add: ${missing.join(', ')}.`);
      return;
    }
    setProfileComplete(true);
    Alert.alert('Profile saved', `${profileName}'s safety profile is ready in this prototype.`, [
      { text: 'Done', onPress: () => router.replace('/profile') },
    ]);
  };

  return (
    <AppScreen contentStyle={styles.content}>
      <View style={styles.topLine}>
        <Pressable accessibilityRole="button" accessibilityLabel={step === 1 ? 'Back to profile' : 'Previous step'} onPress={() => step > 1 ? setStep(step - 1) : router.back()} style={styles.backButton}>
          <Icon name="back" size={20} />
        </Pressable>
        <Text style={styles.stepLabel}>Step {step} of 3</Text>
      </View>
      <View style={styles.progressRow}>
        {[1, 2, 3].map((part) => <View key={part} style={[styles.progressPart, part <= step && styles.progressDone]} />)}
      </View>
      <Text style={styles.editingLabel}>Editing {profileName} · mock profile</Text>

      {step === 1 ? (
        <>
          <Text style={styles.title}>Personal information</Text>
          <Text style={styles.subtitle}>Tell us a bit about you.</Text>
          <View style={styles.twoCols}>
            <View style={styles.col}><Field label="First name" placeholder="First name" value={profile.first} onChangeText={(value) => changeProfile('first', value)} /></View>
            <View style={styles.col}><Field label="Last name" placeholder="Last name" value={profile.last} onChangeText={(value) => changeProfile('last', value)} /></View>
          </View>
          <Field label="Mobile number" placeholder="+234 81 0000 0000" keyboardType="phone-pad" value={profile.phone} onChangeText={(value) => changeProfile('phone', value)} />
          <Field label="Date of birth" placeholder="DD / MM / YYYY" value={profile.birth} onChangeText={(value) => changeProfile('birth', value)} />
          <Field label="Address" placeholder="Street, area" value={profile.address} onChangeText={(value) => changeProfile('address', value)} />
        </>
      ) : null}

      {step === 2 ? (
        <>
          <Text style={styles.title}>Trusted contacts</Text>
          <Text style={styles.subtitle}>Add 3 people we can alert in an emergency.</Text>
          {contacts.map((contact, index) => (
            <View key={`contact-${index}`} style={styles.contactCard}>
              <View style={styles.numberBadge}><Text style={styles.numberText}>{index + 1}</Text></View>
              <View style={styles.contactFields}>
                <Field label="Full name" placeholder={`Contact ${index + 1} name`} value={contact.name} onChangeText={(value) => changeContact(index, 'name', value)} />
                <Field label="Mobile number" placeholder="+234 81 0000 0000" keyboardType="phone-pad" value={contact.phone} onChangeText={(value) => changeContact(index, 'phone', value)} />
              </View>
            </View>
          ))}
        </>
      ) : null}

      {step === 3 ? (
        <>
          <Text style={styles.title}>Where you live</Text>
          <Text style={styles.subtitle}>This helps responders find you faster.</Text>
          <Field label="Country" placeholder="Select country" value={location.country} onChangeText={(value) => changeLocation('country', value)} />
          <View style={styles.twoCols}>
            <View style={styles.col}><Field label="City" placeholder="City" value={location.city} onChangeText={(value) => changeLocation('city', value)} /></View>
            <View style={styles.col}><Field label="Postal code" placeholder="Postal code" value={location.postal} onChangeText={(value) => changeLocation('postal', value)} /></View>
          </View>
          <Field label="House address" placeholder="House number and street" value={location.address} onChangeText={(value) => changeLocation('address', value)} />
          <Field label="Closest trusted contact address" placeholder="Where your nearest contact lives" value={location.contactAddress} onChangeText={(value) => changeLocation('contactAddress', value)} />
        </>
      ) : null}

      <View style={styles.actionArea}>
        <PrimaryButton label={step === 3 ? 'Save profile' : 'Continue'} onPress={step === 3 ? createProfile : continueStep} />
        <Text style={styles.note}>Fictional demo data · changes stay in this session only.</Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, paddingBottom: 14, flexGrow: 1 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backButton: { width: 44, height: 44, borderRadius: 24, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  stepLabel: { color: C.muted, fontSize: 14, fontWeight: '700' },
  progressRow: { flexDirection: 'row', gap: 7, marginTop: 15, marginBottom: 26 },
  progressPart: { height: 4, borderRadius: 3, backgroundColor: '#DFE3E9', flex: 1 },
  progressDone: { backgroundColor: C.red },
  editingLabel: { color: C.muted, fontSize: 12, fontWeight: '600', marginTop: -14, marginBottom: 19 },
  title: { color: C.ink, fontSize: 27, lineHeight: 34, letterSpacing: -0.7, fontWeight: '800' },
  subtitle: { color: C.muted, fontSize: 15, marginTop: 3, marginBottom: 24 },
  twoCols: { flexDirection: 'row', gap: 12 },
  col: { flex: 1 },
  contactCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, borderRadius: 18, backgroundColor: C.white, paddingHorizontal: 17, paddingVertical: 18, marginBottom: 14 },
  numberBadge: { width: 30, height: 30, borderRadius: 16, backgroundColor: C.redSoft, alignItems: 'center', justifyContent: 'center' },
  numberText: { color: C.red, fontSize: 14, fontWeight: '800' },
  contactFields: { flex: 1 },
  actionArea: { flex: 1, minHeight: 86, justifyContent: 'flex-end', paddingTop: 10 },
  note: { color: C.muted, fontSize: 11, textAlign: 'center', lineHeight: 16, marginTop: 10 },
});

function isValidDate(value: string) {
  const match = value.trim().match(/^(\d{2})\s*\/\s*(\d{2})\s*\/\s*(\d{4})$/);
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  return year >= 1900 && year <= new Date().getFullYear() && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
