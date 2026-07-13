# FitTracker — Project Reference for Claude

## What This App Is
A fitness tracking app built with Expo + React Native. The user is new to React Native but has Flutter experience (knows BLoC, flutter_screenutil, clean architecture).

## Tech Stack
- **Expo SDK 53** with Expo Router v5 (file-based routing)
- **NativeWind v4** (Tailwind CSS for React Native) — for layout, spacing, colors
- **TypeScript**
- **Clerk** (`@clerk/clerk-expo` v2) — authentication
- **expo-secure-store** — stores Clerk session token on device
- **@expo/vector-icons** — Ionicons, AntDesign icon sets

## Known Issue — Expo Go + Clerk v2
`@clerk/clerk-expo` v2 pulls in `expo-auth-session` which bundles `expo-crypto@56` containing native module `ExpoCryptoAES`. This crashes Expo Go.

**Fix applied:** Added `overrides` in `package.json` to force all packages to use `expo-crypto ~14.1.5`:
```json
"overrides": { "expo-crypto": "~14.1.5" }
```
After any `npm install`, run `npx expo start --clear` to clear Metro cache.

**Long-term fix:** Run `npx expo run:ios` to create a development build (required for production anyway).

## Folder Structure
```
src/
├── app/                          ← Expo Router screens (navigation only)
│   ├── _layout.tsx               ← ROOT: ClerkProvider + NativeWind CSS
│   ├── (auth)/                   ← Unauthenticated screens (URL: /sign-in etc)
│   │   ├── components/
│   │   │   └── GoogleButton.tsx  ← auth-only component
│   │   ├── sign-in.tsx
│   │   ├── sign-in.style.ts      ← styles separated from screen
│   │   └── sign-up.tsx
│   └── (app)/                    ← Authenticated screens (guarded)
│       ├── _layout.tsx           ← Auth guard: useAuth → Redirect if not signed in
│       └── (tabs)/               ← Bottom tab navigator
│           ├── _layout.tsx       ← Tabs: Home, Exercises, Workout, History, Profile
│           ├── index.tsx         ← Home tab
│           ├── Exercises.tsx
│           ├── Workout.tsx
│           ├── history.tsx
│           └── profile/
│               ├── _layout.tsx   ← Stack navigator for profile sub-screens
│               └── index.tsx
└── shared/                       ← Reusable across entire app
    ├── components/
    │   ├── AppTextInput.tsx      ← reusable text input (email, password etc)
    │   └── PrimaryButton.tsx     ← reusable primary action button
    └── utils/
        └── responsive.ts         ← width() height() ResponsiveScaling()
```

## Key Patterns

### 1. Responsive Utility (Flutter screenutil equivalent)
File: `src/shared/utils/responsive.ts`

```ts
width(90)             // 90% of screen width
height(5.7)           // 5.7% of screen height
ResponsiveScaling(2)  // % of screen diagonal — use for fontSize, borderRadius
```

**Convert Figma px → percentage:**
```
height value: (figmaPx / figmaFrameHeight) × 100
width value:  (figmaPx / figmaFrameWidth)  × 100

Example: 48px on 844px tall frame → (48/844) × 100 = 5.68 → height(5.68)
```

**Rule:** NativeWind `className` for layout/colors. Responsive utils for fontSize, borderRadius, exact heights.

### 2. Screen + Styles Separation
Every screen has a companion style file:
```
sign-in.tsx           ← JSX + logic only
sign-in.style.ts      ← StyleSheet.create() with all responsive values
```

### 3. Component Scoping
- `src/shared/components/` — used across the whole app (AppTextInput, PrimaryButton)
- `src/app/(auth)/components/` — used only inside auth screens (GoogleButton)

### 4. Auth Flow
```
Root _layout.tsx
  → ClerkProvider (wraps everything)
    → (app)/_layout.tsx
        → useAuth() checks isLoaded + isSignedIn
        → if not signed in → <Redirect href="/(auth)/sign-in" />
        → if signed in → shows (tabs)
```

### 5. Route Groups
- `(app)` — parentheses = does NOT appear in URL. Groups authenticated screens.
- `(auth)` — groups unauthenticated screens. URL is just `/sign-in` not `/auth/sign-in`.
- `(tabs)` — groups tab screens under the tab navigator.

## TypeScript Path Alias
`@/` maps to `src/` — configured in `tsconfig.json`:
```ts
import AppTextInput from '@/shared/components/AppTextInput';
```

## Environment Variables
`.env.local` contains:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
```
Accessed via `process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` (declared in `global.d.ts`).

## global.d.ts Declarations
```ts
/// <reference types="nativewind/types" />
declare module "*.css";
declare const process: { env: Record<string, string | undefined> };
```

## What Is NOT Yet Built
- Clerk sign-in / sign-up logic (handleSignIn in sign-in.tsx has a TODO)
- Google OAuth with Clerk
- sign-up.tsx screen UI
- All tab screen content (Exercises, Workout, History, Profile)
- State management / data layer
- API / backend integration
