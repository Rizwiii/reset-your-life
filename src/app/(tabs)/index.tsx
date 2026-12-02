import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

/**
 * Today: Reset Score, today's program action, bad-day mode and SOS.
 * Values are placeholders until logging and programs are wired to data.
 */
export default function TodayScreen() {
  const [badDay, setBadDay] = useState(false);

  return (
    <Screen withTabBar>
      <ThemedText type="title">Today</ThemedText>

      <Card>
        <ThemedText type="small" themeColor="textSecondary">
          Reset Score
        </ThemedText>
        <ThemedText type="subtitle">--</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Log your sleep, movement and mood to see today&apos;s score.
        </ThemedText>
      </Card>

      {badDay ? (
        <Card>
          <ThemedText type="smallBold">Bad-day mode is on</ThemedText>
          <ThemedText>
            Just one tiny win today: drink a glass of water and take five slow breaths. Your
            streak is paused, not broken.
          </ThemedText>
          <Button label="I'm feeling better" variant="secondary" onPress={() => setBadDay(false)} />
        </Card>
      ) : (
        <Card>
          <ThemedText type="small" themeColor="textSecondary">
            Today&apos;s action
          </ThemedText>
          <ThemedText type="smallBold">Pick a Reset Program to get your first action.</ThemedText>
          <Button label="See programs" variant="secondary" onPress={() => router.push('/programs')} />
        </Card>
      )}

      <View style={styles.actions}>
        {!badDay && (
          <Button label="I'm struggling today" variant="secondary" onPress={() => setBadDay(true)} />
        )}
        <Button label="SOS: I have a craving" variant="danger" onPress={() => router.push('/sos')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: Spacing.two,
  },
});
