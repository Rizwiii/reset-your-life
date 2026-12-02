import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

const STEPS = [
  'Pause. You don’t have to act on this craving right now.',
  'Breathe in for 4 seconds, out for 6. Repeat five times.',
  'Notice where you feel the urge in your body. Just watch it.',
  'Cravings rise and fall like a wave. Let this one pass.',
];

/** Craving SOS: a 2 minute urge-surfing exercise. Timer and trigger note come next. */
export default function SosScreen() {
  return (
    <Screen>
      <ThemedText type="title">Ride the wave</ThemedText>
      <ThemedText themeColor="textSecondary">Two minutes. Follow along.</ThemedText>
      {STEPS.map((step, i) => (
        <Card key={step}>
          <ThemedText type="small" themeColor="textSecondary">
            Step {i + 1}
          </ThemedText>
          <ThemedText>{step}</ThemedText>
        </Card>
      ))}
      <Button label="I made it through" onPress={() => router.back()} />
      <Button label="I need more help" variant="secondary" onPress={() => router.push('/crisis')} />
    </Screen>
  );
}
