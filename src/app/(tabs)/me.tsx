import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function MeScreen() {
  return (
    <Screen withTabBar>
      <ThemedText type="title">Me</ThemedText>
      <Card>
        <ThemedText type="smallBold">Coming next</ThemedText>
        <ThemedText themeColor="textSecondary">
          Profile, future-self letters, circles, health sync, reminders, settings and your
          subscription.
        </ThemedText>
      </Card>
      <Button label="Get crisis help" variant="secondary" onPress={() => router.push('/crisis')} />
      <Button
        label="Preview onboarding"
        variant="secondary"
        onPress={() => router.push('/onboarding')}
      />
      <ThemedText type="small" themeColor="textSecondary">
        Reset Your Life is not medical advice and does not replace a doctor or therapist.
      </ThemedText>
    </Screen>
  );
}
