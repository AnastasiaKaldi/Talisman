import { Stack } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { FontFamilies } from '../../../constants/Fonts';

export default function DMLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.midnightViolet },
        headerTintColor: Colors.lightGold,
        headerTitleStyle: { fontFamily: FontFamilies.title, letterSpacing: 1 },
        headerBackTitle: '',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="notepad/index" options={{ title: 'Notes' }} />
      <Stack.Screen name="notepad/[id]" options={{ title: 'Edit Note' }} />
      <Stack.Screen name="encounter/index" options={{ title: 'Encounters' }} />
      <Stack.Screen name="encounter/[id]" options={{ title: 'Run Encounter' }} />
      <Stack.Screen name="maps/index" options={{ title: 'Maps' }} />
      <Stack.Screen name="maps/[id]" options={{ title: 'Map Viewer' }} />
    </Stack>
  );
}
