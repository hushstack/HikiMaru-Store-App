# HikiMaru Store App

A grocery store mobile app built with Expo, React Native, and TypeScript. The UI is based on the provided Nectar-style grocery app screenshots, including auth screens, home, explore, cart, favorites, checkout, and account flows.

## Tech Stack

- Expo SDK 54
- React Native
- TypeScript
- React Navigation
- Zustand
- React Native Reanimated
- Lucide React Native
- Expo Image
- Expo Linear Gradient

## Project Structure

```text
src/
├── application/       # App providers and navigation
├── components/        # Reusable UI, layout, and shared components
├── features/          # Feature-based screens, mock data, and types
├── services/          # API/storage placeholders for future backend work
├── store/             # Global state stores
├── theme/             # Colors, spacing, radius, typography, shadows
├── types/             # Shared TypeScript types
└── utils/             # Utility helpers
```

## Features

- Splash and onboarding flow
- Phone number and OTP screens
- Login and signup screens
- Location selection
- Product home screen
- Product detail screen
- Explore categories
- Search and filters
- Cart and favorites
- Checkout bottom sheet
- Order success and failed states
- Account menu

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the Expo dev server:

```bash
pnpm start
```

Run on Android:

```bash
pnpm android
```

Run on a real Android phone with USB:

```bash
adb devices
adb reverse tcp:8081 tcp:8081
pnpm expo start --localhost --android -c
```

Run on a real phone with QR code:

```bash
pnpm expo start --lan -c
```

If LAN does not connect, try tunnel:

```bash
pnpm expo start --tunnel -c
```

Run on web:

```bash
pnpm web
```

Run TypeScript check:

```bash
pnpm tsc --noEmit
```

## Notes

The app currently uses realistic mock data. The folder structure is prepared so mock data can be replaced with real API services later.
