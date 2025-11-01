## Open Car Charging — React Native (Expo) App

This project is an Expo React Native (TypeScript) app scaffolded with `create-expo-app`.

### Prerequisites
- Node.js >= 20.19.4 is recommended (avoid engine warnings and Metro issues)
  - On Windows, consider using `nvm-windows` to manage Node versions.
- For Android: Android Studio with SDKs and an emulator, or a physical Android device with USB debugging enabled.

### Install
Dependencies are installed automatically by the scaffolder. If you need to reinstall:

```bash
npm install
```

### Run
- Android: `npm run android`
- iOS: `npm run ios` (requires macOS; use Expo Go on iOS otherwise)
- Web: `npm run web`

### Recommended
- Upgrade Node if you saw EBADENGINE warnings during setup.
- Install the Expo CLI globally for convenience:

```bash
npm i -g expo
```

### Project Structure
- `App.tsx`: Entry component
- `index.ts`: App bootstrap
- `app.json`: Expo app config
- `assets/`: App icons and splash assets
- `tsconfig.json`: TypeScript config


