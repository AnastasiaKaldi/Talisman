import { Stack } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { FontFamilies } from '../../../constants/Fonts';

export default function CompendiumLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.fern },
        headerTintColor: Colors.limeCream,
        headerTitleStyle: { fontFamily: FontFamilies.title, letterSpacing: 1 },
        headerBackTitle: '',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="races" options={{ title: 'Races' }} />
      <Stack.Screen name="classes" options={{ title: 'Classes' }} />
      <Stack.Screen name="mechanics" options={{ title: 'Game Mechanics' }} />
      <Stack.Screen name="lore" options={{ title: 'Lore & World' }} />
    </Stack>
  );
}
