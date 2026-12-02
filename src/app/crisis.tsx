import { router } from 'expo-router';
import { Linking } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

/** Always free and reachable from SOS, bad-day mode and settings. US launch: 988 Lifeline. */
export default function CrisisScreen() {
  return (
    <Screen>
      <ThemedText type="title">You&apos;re not alone</ThemedText>
      <ThemedText>
        If you&apos;re thinking about hurting yourself or feel unsafe, talk to someone now. It&apos;s
        free and confidential, 24/7.
      </ThemedText>
      <Card>
        <ThemedText type="smallBold">988 Suicide and Crisis Lifeline</ThemedText>
        <Button label="Call 988" variant="danger" onPress={() => Linking.openURL('tel:988')} />
        <Button label="Text 988" variant="secondary" onPress={() => Linking.openURL('sms:988')} />
      </Card>
      <ThemedText type="small" themeColor="textSecondary">
        If you are in immediate danger, call 911.
      </ThemedText>
      <Button label="Close" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}
