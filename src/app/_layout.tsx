import { Stack } from "expo-router";
import { SafexoneStateProvider } from "../components/safexone-state";

export default function RootLayout() {
  return (
    <SafexoneStateProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#EDF2EF' } }} />
    </SafexoneStateProvider>
  );
}
