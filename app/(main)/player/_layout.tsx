import { Stack } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { FontFamilies } from '../../../constants/Fonts';

export default function PlayerLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.darkSlateGreen },
        headerTintColor: Colors.limeCream,
        headerTitleStyle: { fontFamily: FontFamilies.title, letterSpacing: 1 },
        headerBackTitle: '',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="character/index" options={{ title: 'Characters' }} />
      <Stack.Screen name="character/[id]" options={{ title: 'Character Sheet' }} />
      <Stack.Screen name="dice" options={{ title: 'Dice Roller' }} />
      <Stack.Screen name="notepad/index" options={{ title: 'My Notes' }} />
      <Stack.Screen name="notepad/[id]" options={{ title: 'Edit Note' }} />
    </Stack>
  );
}
