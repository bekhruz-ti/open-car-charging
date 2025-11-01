App.tsx:  
The main entry point of the Expo React Native app written in TypeScript. This file sets up the NavigationContainer from React Navigation, applies the app theme with rich green accents (#1DB954) and minimalistic white/gray base colors using a custom Tailwind/nativewind config or StyleSheet. It initializes the Bottom Tab Navigator with four tabs: Map, Stations, Wallet, Profile. Each tab uses a stack navigator allowing further screens if needed. The tab bar is styled as a floating bar with rounded corners and shadow, using Expo vector icons or lucide-react-native icons for each tab (Map, List, Wallet, Profile). The app wraps all navigation inside the NavigationContainer. It also imports the mock data provider for use in screens if needed. Global state is handled simply with React local state or context if needed. It uses TypeScript with proper typing for navigation props.

navigation/BottomTabs.tsx:  
Defines the bottom tab navigator with React Navigation's createBottomTabNavigator. It configures four tabs: MapScreen, StationsScreen, WalletScreen, ProfileScreen. Each tab has an icon from Expo vector icons or lucide-react-native with the accent green color (#1DB954) when active and gray when inactive. The tab bar is styled as a floating pill-shaped bar with shadow and padding, positioned slightly above the bottom edge. The tab bar background is white. This file exports the BottomTabs component used in App.tsx.

screens/MapScreen.tsx:  
Displays a full-screen MapLibre GL map centered on Uzbekistan coordinates with zoom appropriate to show multiple stations. It loads the mock stations from /data/mockStations.ts and renders markers on the map for each station's coordinates. Each marker is a tappable icon/button. Tapping a marker opens a bottom sheet modal (React Native Modal or React Native Gesture Bottom Sheet) displaying station details: name, address, price per kWh (e.g. “UZS 2,500”), and status (Available or Busy) with a colored indicator (green for available, gray/red for busy). The bottom sheet includes two buttons: “Navigate” and “Pay” which perform mock actions (e.g. toast or alert). The map uses MapLibre GL with vector tiles and controls disabled except zoom. The styling is minimalistic with rounded cards for the bottom sheet.

screens/StationsScreen.tsx:  
Shows a scrollable list of all charging stations from mock data. The top area includes a search bar for filtering stations by name/location text, and filter toggles: filter by price (cheapest first) and filter by status (only available). There is a sort toggle between “Cheapest” and “Nearest” (mock nearest sorting as stations have lat/lng but no user location – so just toggle sorting by price ascending or default order). Each station is displayed using the reusable StationCard component that shows name, address, price, and status with icon and colored status indicator. The list uses FlatList with key extraction by station id. The UI styling is minimalistic with white background, subtle gray dividers, and green accent highlights for active filters and sort toggles.

screens/WalletScreen.tsx:  
Displays a mock wallet screen showing a mock balance (e.g. “UZS 75,000”) prominently at the top in large text with rich green accent. Below is a “Top up” button styled with green background, rounded corners, and shadow, that triggers a mock action (alert or toast). Below the button is a scrollable list of mock transactions (date, station name, amount) displayed in card style with subtle shadows and rounded corners. Transactions use mock data defined locally in the file or imported. The entire screen uses white background and green accent highlights for amounts and buttons.
screens/ProfileScreen.tsx:  
Displays mock user profile data: user name (e.g. “Azizbek”), EV model (e.g. “Tesla Model 3”), and a placeholder for Settings section (just a text block). At the bottom is a “Log out” button styled with green accent that performs no logic but triggers a toast or alert. The layout uses clean typography with spacing and minimalistic styling, white background, subtle shadows, and rounded cards for the profile info. Uses system font or Inter if loaded.

components/StationCard.tsx:  
A reusable card component that accepts a station object (id, name, address, price, status) as props. Displays the station name prominently with address below in smaller font. Shows price per kWh on the right side in bold green text. Displays a colored status indicator circle: green if available, gray/red if busy. The card has white background, subtle shadow, rounded corners (borderRadius 16), and padding. The entire card is touchable (TouchableOpacity) with a callback prop for onPress if needed. Uses clean, minimalistic typography and spacing.

data/mockStations.ts:  
Exports a TypeScript typed array of 5–6 station objects matching the shape: id (number), name (string), lat (number), lng (number), price (number), status (“available” | “busy”), address (string). Provides mock data exactly as specified including “Tashkent FastCharge” and “Sergeli EV Hub” plus other stations with realistic lat/lng in Uzbekistan. This file is imported by MapScreen and StationsScreen.

package.json:  
Defines the project dependencies and scripts for Expo React Native app using TypeScript. Includes dependencies: react, react-native, expo, react-navigation/native, react-navigation/bottom-tabs, react-navigation/stack, react-native-screens, react-native-safe-area-context, react-native-gesture-handler, react-native-reanimated, maplibre-gl-react-native (or suitable MapLibre package for React Native), tailwindcss or nativewind, lucide-react-native or @expo/vector-icons, typescript, @types/react, @types/react-native, and Expo SDK dependencies. Scripts include “start” to run Expo, “build” if applicable. Configures Expo environment for TypeScript.

tsconfig.json:  
TypeScript configuration file set up for React Native with strict typing. Includes JSX support, ESNext module, React Native typings, and paths if needed.

README.md:  
Provides a comprehensive overview of the UZCharge app. Explains app purpose, technology stack, installation instructions (npm install, npm start), available screens and features, mock data use, navigation structure, styling theme, and notes on future backend integration. Includes instructions for running on Expo Go or simulator. Describes folder structure and how to extend the app. Mentions that no real payment or navigation services are connected yet, only mock actions.

---

This file/folder structure and descriptions enable a developer to implement the entire UZCharge MVP app with all specified features and styling using Expo React Native and TypeScript.

---