# Vue Lite Smart Glasses Companion App

A cross-platform React Native & Expo companion app for **Vue Lite** smart glasses. Built following design engineering and mobile native principles from Emil Kowalski, Apple Design WWDC guidelines, and the Smart Glasses platform map.

---

## 🌟 Features Implemented

### 1. 🔋 Dual Battery Check & Telemetry
- **Independent L & R Temple Monitoring**: Vue Lite frames carry independent lithium cells in each arm. The app displays real-time percentage gauges for both the **Left Temple** and **Right Temple**.
- **Circular SVG Telemetry Gauges**: Fluid color-coded arcs (Green > 40%, Yellow 20–40%, Red ≤ 20%).
- **Charging State**: Real-time status for the Vue magnetic USB dock or charging case.
- **Estimated Run Times**: Listening time (~5h on full charge) and Standby battery life (~4 days).
- **Cell Health**: Monitors battery cycle health and degradation.

### 2. 📱 Multiple Device Connection Manager
- **Pair Multiple Vue Frames**: Manage multiple pairs (e.g. *Everyday Onyx*, *Blue Light Work*, *Polarized Sunglasses*).
- **Seamless Active Switcher**: Switch which pair is active with one tap.
- **Bluetooth LE Telemetry**: Live RSSI signal strength in dBm, connection status, and multipoint audio status.
- **Device Pairing Flow**: Quick modal to scan and pair new frames.

### 3. ⚡ Custom Shortcuts (Touch & Swipe Gestures)
- **Separate Arm Configurations**: Customize the **Left Temple** (Productivity/AI) and **Right Temple** (Audio/Calls).
- **Supported Gestures**:
  - `Single Tap`
  - `Double Tap`
  - `Triple Tap`
  - `Press & Hold (2s)`
  - `Slide Forward ➔`
  - `Slide Backward ⬅`
- **Actions Catalog**: Play/Pause, Next Track, Previous Track, Voice Assistant (Siri / Google), Volume Up, Volume Down, Ambient Sound Pass-through, Quick AI Voice Memo, Mute Microphone, Ring My Phone, Toggle Posture Monitor.
- **Interactive Gesture Test Pad**: An on-screen touch and swipe test pad with haptic feedback to test your shortcuts live without needing physical glasses plugged in.

### 4. 🎚️ Directional Sound & Acoustic EQ
- **5 Custom EQ Presets**:
  - `Balanced` (Natural acoustics for music)
  - `Vocal Clarity` (Enhanced mid-frequencies for phone calls and meetings)
  - `Bass Boost` (Low-frequency compensation for open-ear acoustics)
  - `Podcast & Speech` (De-essed crisp dialogue)
  - `3D Immersive` (Binaural spatial soundstage widening)
- **Dynamic Frequency Response Visualizer**: Real-time SVG EQ curve showing Bass, Mids, Treble, and Air.
- **Hardware Toggles**: 3D Spatial Binaural Audio & Optical Wearing Detection (Auto-pause on frame removal).

### 5. 📍 Find My Glasses (Proximity Radar & Audio Chirp)
- **Live Bluetooth Radar**: Visual animated radar rings with signal distance estimate (e.g., *Within 1 meter*, *Same room*, *Weak signal*).
- **Acoustic Chirp Tone**: Plays a loud 3kHz locator chime through the Left, Right, or Both temple speakers.
- **Last Known Location**: Records GPS coordinates and timestamp of last Bluetooth connection with one-tap link to Maps.

### 6. 🧘 Posture & Health Monitor
- **Head Tilt IMU Detection**: Leverages the glasses' 6-axis gyroscope/accelerometer to detect slouching or forward head tilt.
- **Configurable Sensitivity**: Low, Medium, High tilt thresholds with custom alert delay.

---

## 🛠️ How Skills Were Applied

- **`find-skills`**: Used to search and discover top agent skills (`vercel-react-native-skills`, `smart-glasses`, `expo-web-to-native`).
- **`apple-design` & `emil-design-eng`**: Tactile `:active` button scales (`transform: scale(0.97)`), sub-300ms responsive feedback, translucent materials with border highlights, dark mode aesthetic, Dynamic Island-inspired event banners.
- **`animate-expo` & `gestures`**: Direct manipulation gesture design, UI-thread animations, tactile haptic feedback (`expo-haptics`).
- **`mobile-native`**: 44pt touch targets, safe area spacing, overscroll boundaries, no sticky hover bugs.
- **`pick-ui-library`**: Zustand for clean reactive state management and event subscription.
- **`smart-glasses`**: Adheres to the BLE peripheral architecture, Bluetooth LE telemetry, and glasses speaker constraints.

---

## 🚀 How to Download & Use

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- [Git](https://git-scm.com/)
- **On your phone (easiest):** Install the **Expo Go** app from the [App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779) or [Google Play (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 1. Clone the repository
```bash
git clone https://github.com/Patelnilkanth/vue-glasses-app.git
cd vue-glasses-app
```

### 2. Install dependencies
```bash
npm install
```
> **Windows PowerShell note:** If PowerShell says `npm.ps1 cannot be loaded because running scripts is disabled on this system`, either use **Command Prompt (`cmd`)**, use `npm.cmd install` / `npx.cmd expo start`, or enable local scripts once in PowerShell with:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

### 3. Run the app

#### On your Phone (iOS or Android via Expo Go)
```bash
npx expo start
```
Scan the QR code in the terminal using the **Camera app** (iOS) or **Expo Go** (Android).

#### On Web (Browser)
```bash
npx expo start --web
```

#### On Android Emulator / Connected Device
```bash
npx expo start --android
```

#### On iOS Simulator (macOS only)
```bash
npx expo start --ios
```
