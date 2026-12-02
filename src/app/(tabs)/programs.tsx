import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { PROGRAMS } from '@/data/programs';

export default function ProgramsScreen() {
  return (
    <Screen withTabBar>
      <ThemedText type="title">Programs</ThemedText>
      <ThemedText themeColor="textSecondary">
        One small action a day. Finish a program and start the next.
      </ThemedText>
      {PROGRAMS.map((program) => (
        <Card key={program.id}>
          <ThemedText type="subtitle">{program.title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {program.days} days
          </ThemedText>
          <ThemedText>{program.summary}</ThemedText>
          <Button label="Coming soon" variant="secondary" disabled />
        </Card>
      ))}
    </Screen>
  );
}
