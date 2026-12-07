# SafeXone

SafeXone is a mobile safety companion prototype designed to make it easier to start an emergency flow, share safety details with trusted contacts, and keep key personal information together.

The interface is built from the SafeXone app UI screens and focuses on a clear, quick-to-use experience.

## Prototype features

- Home screen with a press-and-hold SOS preview.
- Emergency report flow for medical, fire, crime, or accident situations.
- Responder status preview after an SOS or report.
- Location-sharing controls with sample durations and trusted contacts.
- Three-step profile setup for personal details, contacts, and home address.
- Profile screen for reviewing the details entered during setup.

## Prototype limitations

SafeXone is currently a frontend demo. It does not contact emergency services or responders, place calls, send your location to trusted contacts or a SafeXone server, or upload photos. When enabled, foreground GPS reads your device location and displays it on a map; map providers may receive requests centered near your location. Profile and contact details are kept in app memory for the current session and are cleared when the app restarts.

**Do not rely on this prototype in a real emergency.**

## Run the app

Install dependencies and start Expo:

```bash
npm install
npx expo start
```

Open the project in Expo Go, an Android emulator, an iOS simulator, or the web preview from the Expo CLI.

## Dependencies

Runtime dependencies (versions from `package.json`):

- `@expo/ui` — `~58.1.0`
- `expo` — `~58.1.1`
- `expo-constants` — `~58.0.16`
- `expo-device` — `~58.0.5`
- `expo-font` — `~58.0.12`
- `expo-glass-effect` — `~58.0.6`
- `expo-image` — `~58.0.19`
- `expo-linking` — `~58.0.17`
- `expo-location` — `~58.0.24`
- `expo-router` — `~58.0.34`
- `expo-splash-screen` — `~58.0.15`
- `expo-status-bar` — `~58.0.5`
- `expo-symbols` — `~58.0.5`
- `expo-system-ui` — `~58.0.7`
- `expo-web-browser` — `~58.1.0`
- `react` — `19.3.0`
- `react-dom` — `19.3.0`
- `react-native` — `0.88.1`
- `react-native-gesture-handler` — `~3.3.0`
- `react-native-maps` — `1.29.11`
- `react-native-reanimated` — `4.7.1`
- `react-native-safe-area-context` — `~5.11.1`
- `react-native-screens` — `~4.30.1`
- `react-native-web` — `~0.21.4`
- `react-native-worklets` — `0.13.0`

Development dependencies:

- `@types/react` — `~19.3.0`
- `eslint` — `^9.0.0`
- `eslint-config-expo` — `~58.0.4`
- `typescript` — `~6.0.3`
