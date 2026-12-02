import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { PROGRAMS, type ProgramId } from '@/data/programs';
import { useTheme } from '@/hooks/use-theme';

const GOALS = ['Lose weight', 'Improve my mood', 'Sleep better', 'Stress less', 'Eat healthier'];
const MOODS = ['Very low', 'Low', 'Okay', 'Good', 'Great'];
const STEPS = ['welcome', 'goals', 'checkin', 'program', 'letter', 'plan', 'paywall'] as const;

/**
 * Onboarding: gathers the user's info step by step, builds their plan,
 * then shows the paywall. Answers are held in memory until accounts exist.
 */
export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState<string[]>([]);
  const [mood, setMood] = useState<number | null>(null);
  const [programId, setProgramId] = useState<ProgramId | null>(null);
  const [letter, setLetter] = useState('');
  const theme = useTheme();

  const current = STEPS[step];
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => (step === 0 ? router.back() : setStep((s) => s - 1));
  const finish = () => router.replace('/');
  const program = PROGRAMS.find((p) => p.id === programId);

  const toggleGoal = (goal: string) =>
    setGoals((g) => (g.includes(goal) ? g.filter((x) => x !== goal) : [...g, goal]));

  const option = (label: string, selected: boolean, onPress: () => void) => (
    <Pressable
      key={label}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.option,
        {
          borderColor: selected ? theme.primary : theme.border,
          backgroundColor: selected ? theme.backgroundSelected : theme.backgroundElement,
        },
      ]}>
      <ThemedText>{label}</ThemedText>
    </Pressable>
  );

  return (
    <Screen>
      <ThemedText type="small" themeColor="textSecondary">
        Step {step + 1} of {STEPS.length}
      </ThemedText>

      {current === 'welcome' && (
        <>
          <ThemedText type="title">Reset your life, one small step at a time</ThemedText>
          <ThemedText themeColor="textSecondary">
            Body and mind, together. No strict diets, no guilt on bad days.
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Reset Your Life is not medical advice and does not replace a doctor or therapist.
          </ThemedText>
          <Button label="Get started" onPress={next} />
        </>
      )}

      {current === 'goals' && (
        <>
          <ThemedText type="subtitle">What do you want to reset?</ThemedText>
          <ThemedText themeColor="textSecondary">Pick as many as you like.</ThemedText>
          {GOALS.map((g) => option(g, goals.includes(g), () => toggleGoal(g)))}
          <Button label="Continue" onPress={next} disabled={goals.length === 0} />
        </>
      )}

      {current === 'checkin' && (
        <>
          <ThemedText type="subtitle">How have you been feeling lately?</ThemedText>
          {MOODS.map((m, i) => option(m, mood === i, () => setMood(i)))}
          {mood !== null && mood <= 1 && (
            <Card>
              <ThemedText type="small">
                Thanks for being honest. If things feel too heavy, support is available any time.
              </ThemedText>
              <Button
                label="Get crisis help"
                variant="secondary"
                onPress={() => router.push('/crisis')}
              />
            </Card>
          )}
          <Button label="Continue" onPress={next} disabled={mood === null} />
        </>
      )}

      {current === 'program' && (
        <>
          <ThemedText type="subtitle">Choose your first Reset Program</ThemedText>
          {PROGRAMS.map((p) =>
            option(`${p.title} · ${p.days} days`, programId === p.id, () => setProgramId(p.id)),
          )}
          <Button label="Continue" onPress={next} disabled={programId === null} />
        </>
      )}

      {current === 'letter' && (
        <>
          <ThemedText type="subtitle">Write to your future self</ThemedText>
          <ThemedText themeColor="textSecondary">
            Why are you starting today? You&apos;ll read this again on day 7, 21 and 30.
          </ThemedText>
          <TextInput
            multiline
            value={letter}
            onChangeText={setLetter}
            placeholder="Dear future me..."
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              { color: theme.text, borderColor: theme.border, backgroundColor: theme.backgroundElement },
            ]}
          />
          <Button label="Continue" onPress={next} />
          <Button label="Skip for now" variant="secondary" onPress={next} />
        </>
      )}

      {current === 'plan' && (
        <>
          <ThemedText type="subtitle">Your reset plan is ready</ThemedText>
          <Card>
            <ThemedText type="smallBold">{program?.title}</ThemedText>
            <ThemedText themeColor="textSecondary">{program?.summary}</ThemedText>
          </Card>
          <Card>
            <ThemedText type="smallBold">Focus areas</ThemedText>
            <ThemedText themeColor="textSecondary">{goals.join(', ')}</ThemedText>
          </Card>
          <Button label="Start my plan" onPress={next} />
        </>
      )}

      {current === 'paywall' && (
        <>
          <ThemedText type="subtitle">Unlock your full plan</ThemedText>
          <ThemedText themeColor="textSecondary">
            Try it free for 7 days. Cancel any time. Payment options will be connected in a later
            step.
          </ThemedText>
          <Button label="Start free trial" onPress={finish} />
          <ThemedText type="small" themeColor="textSecondary">
            SOS and crisis help are always free.
          </ThemedText>
        </>
      )}

      <View style={styles.backRow}>
        <Button label="Back" variant="secondary" onPress={back} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  option: {
    borderWidth: 1.5,
    borderRadius: Radius.medium,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  input: {
    minHeight: 140,
    borderWidth: 1,
    borderRadius: Radius.medium,
    padding: Spacing.three,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  backRow: {
    marginTop: Spacing.two,
  },
});
