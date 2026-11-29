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

SafeXone is currently a frontend demo. It does not contact emergency services or responders, place calls, track or share a real location, or upload photos. Profile and contact details are kept in app memory for the current session and are cleared when the app restarts.

**Do not rely on this prototype in a real emergency.**

## Run the app

Install dependencies and start Expo:

```bash
npm install
npx expo start
```

Open the project in Expo Go, an Android emulator, an iOS simulator, or the web preview from the Expo CLI.

## Built with

- Expo SDK 58
- React Native
- Expo Router
- TypeScript
