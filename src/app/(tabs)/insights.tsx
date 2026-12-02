import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function InsightsScreen() {
  return (
    <Screen withTabBar>
      <ThemedText type="title">Insights</ThemedText>
      <Card>
        <ThemedText type="smallBold">Your patterns will show up here</ThemedText>
        <ThemedText themeColor="textSecondary">
          After a few days of logging, you&apos;ll see how your sleep, food, movement and mood
          affect each other.
        </ThemedText>
      </Card>
    </Screen>
  );
}
