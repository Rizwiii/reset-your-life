# Reset Your Life

An iOS and Android app that helps people reset body and mind together: Reset Programs, a daily Reset Score, mood and body insights, bad-day mode and Craving SOS.

Built with [Expo](https://expo.dev) (React Native, TypeScript) and Expo Router.

## Run it

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone, or press `w` to open it in a browser.

## Project layout

| Path | What lives there |
| --- | --- |
| `src/app/(tabs)/` | The four main tabs: Today, Programs, Insights, Me |
| `src/app/onboarding/` | Step-by-step onboarding, plan preview and paywall |
| `src/app/sos.tsx` | Craving SOS exercise |
| `src/app/crisis.tsx` | Crisis help (988 Lifeline), always free |
| `src/constants/theme.ts` | Design tokens: colors, spacing, radius. Replace with the Figma tokens. |
| `src/components/` | Shared UI: `Screen`, `Card`, `Button`, themed text and views |
| `src/data/` | Static content such as the launch programs |

## Checks

```bash
npm run typecheck
npm run lint
```
