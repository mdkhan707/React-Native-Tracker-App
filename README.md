# FitTracker

A fitness tracking mobile app built with Expo and React Native. Supports Android and iOS with a shared codebase.

---

## Tech Stack

| Category | Library / Tool | Version |
|---|---|---|
| Framework | [Expo](https://expo.dev/) | SDK 53 |
| Mobile | [React Native](https://reactnative.dev/) | 0.79.4 |
| Language | TypeScript | ~5.8.3 |
| Navigation | [Expo Router](https://expo.github.io/router/) (file-based) | v5 |
| Styling | [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for RN) | v4 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | v3.4 |
| Auth | [Clerk](https://clerk.com/) (`@clerk/clerk-expo`) | v2 |
| Database | [Supabase](https://supabase.com/) | v2 |
| Secure Storage | [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/) | ~14.2 |
| Icons | [@expo/vector-icons](https://docs.expo.dev/guides/icons/) (Ionicons, AntDesign) | ^14.1 |
| Animations | [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) | ~3.17 |
| Web Browser | expo-web-browser | ~14.2 |

---

## Features

- **Authentication** — Email/password sign-up, sign-in, email verification (OTP), powered by Clerk
- **Bottom Tab Navigation** — Home, Exercises, Workout, History, Profile
- **Profile Screen** — Avatar with initials, workout stats (total workouts, total time, streak), menu items
- **Screen Time** (Android) — Native module using `UsageStatsManager` to display daily app usage statistics, permission management
- **Responsive UI** — Custom responsive utilities (`width()`, `height()`, `ResponsiveScaling()`) equivalent to Flutter's `flutter_screenutil`
- **Dark/Light mode** — Via `userInterfaceStyle: automatic` in Expo config

---

## Project Structure

```
src/
├── app/                        ← Expo Router screens
│   ├── _layout.tsx             ← Root: ClerkProvider + NativeWind CSS
│   ├── (auth)/                 ← Unauthenticated screens
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   └── verify-email.tsx
│   └── (app)/                  ← Authenticated screens (guarded)
│       ├── _layout.tsx         ← Auth guard + ProfileProvider
│       └── (tabs)/             ← Bottom tab navigator
│           ├── index.tsx       ← Home
│           ├── Exercises.tsx
│           ├── Workout.tsx
│           ├── history.tsx
│           └── profile/
│               ├── index.tsx
│               └── screen-time.tsx
├── features/                   ← Feature modules
│   ├── auth/hooks/             ← useSignInForm, useSignUpForm, useVerifyEmail
│   ├── profile/context/        ← ProfileContext (single fetch, shared via context)
│   ├── screenTime/hooks/       ← useScreenTime (Android native module hook)
│   └── workouts/hooks/         ← useWorkouts
├── shared/
│   ├── components/             ← AppTextInput, PrimaryButton
│   └── utils/
│       ├── responsive.ts       ← width(), height(), ResponsiveScaling()
│       └── formatters.ts       ← formatDuration, formatDate, getGreeting, getInitials
├── modules/
│   └── ScreenTime.ts           ← JS bridge for Android ScreenTime native module
└── styles/                     ← StyleSheet files (separated from screen files)
    ├── auth/
    └── tabs/

android/
└── app/src/main/java/com/imdaniyalkhan/fitapp/
    ├── ScreenTimeModule.kt     ← Android native module (UsageStatsManager)
    └── ScreenTimePackage.kt    ← ReactPackage registration
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Android Studio (for Android builds)
- Xcode (for iOS builds, macOS only)

### Environment Variables

Create a `.env.local` file in the root:

```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Install & Run

```bash
# Install dependencies
npm install

# Run on Android (native build)
npx expo run:android

# Run on iOS (native build)
npx expo run:ios
```

> **Note:** This app requires a native build (`run:android` / `run:ios`). It will **not** work with Expo Go because `@clerk/clerk-expo` v2 includes native modules incompatible with Expo Go.

---

## Android Screen Time Permission

The Screen Time feature requires the `PACKAGE_USAGE_STATS` permission, which must be granted manually by the user:

1. Open the app
2. Navigate to **Profile → Screen Time**
3. Tap **Grant Permission** → enable the app in Android Settings → Usage Access

---

## Known Issues

- **Expo Go incompatibility** — `@clerk/clerk-expo` v2 pulls in `expo-crypto@56` which contains a native module that crashes Expo Go. A workaround (`overrides: { "expo-crypto": "~14.1.5" }`) is applied in `package.json`. Always use `npx expo run:android` / `npx expo run:ios`.

---

## Responsive Utilities

Instead of fixed pixel values, all sizing uses percentage-based utilities:

```ts
import { width, height, ResponsiveScaling } from '@/shared/utils/responsive';

// Examples
width(90)            // 90% of screen width
height(5.7)          // 5.7% of screen height
ResponsiveScaling(2) // 2% of screen diagonal — for fontSize, borderRadius
```

To convert Figma values:

```
height: (figmaPx / figmaFrameHeight) × 100
width:  (figmaPx / figmaFrameWidth)  × 100
```

---

## Path Aliases

`@/` maps to `src/` (configured in `tsconfig.json`):

```ts
import AppTextInput from '@/shared/components/AppTextInput';
```

---

## License

MIT
