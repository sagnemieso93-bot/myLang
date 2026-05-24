# 🎤 SpeakRise — AI-Powered English Learning App for Africa

> Africa's next-generation AI English learning platform. Built for Ethiopian and African learners with a premium, futuristic, and human-centered design.

---

## 📱 Overview

SpeakRise is a full React Native (Expo) mobile application that helps African learners build English speaking fluency through:

- 🤖 **AI Conversation Practice** — Chat and speak with an AI tutor
- 🎯 **Pronunciation Coaching** — Real-time feedback on your spoken English
- 📚 **Structured Lessons** — Grammar, vocabulary, listening, and speaking exercises
- 📶 **Offline Learning with Voice** — Download packs and practice speaking without internet
- 🔥 **Gamification** — XP, streaks, badges, leaderboards, and daily goals
- 🌍 **Community Features** — Speaking clubs, leaderboards, friend challenges
- 🌿 **Localized Support** — Afaan Oromo and Amharic language assistance

---

## 🏗️ Project Structure

```
speakrise/
├── App.tsx                          # Root entry point
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── babel.config.js                  # Babel config
│
└── src/
    ├── context/
    │   └── AppContext.tsx            # Global state (user, XP, streak, language)
    │
    ├── data/
    │   └── appData.ts               # All app content (lessons, phrases, leaderboard, etc.)
    │
    ├── hooks/
    │   ├── useVoice.ts              # Microphone, speech recording, TTS, pronunciation analysis
    │   └── useOfflineStorage.ts     # Download manager for offline lesson packs
    │
    ├── navigation/
    │   ├── OnboardingNavigator.tsx  # Onboarding flow controller
    │   └── TabNavigator.tsx         # Bottom tab navigation (Home/Learn/Speak/Community/Profile)
    │
    ├── screens/
    │   ├── onboarding/
    │   │   ├── WelcomeScreen.tsx    # Splash/welcome with animations
    │   │   ├── LanguageScreen.tsx   # Afaan Oromo / Amharic language selection
    │   │   ├── NameScreen.tsx       # User name entry
    │   │   └── LevelScreen.tsx      # Level + learning goals selection
    │   │
    │   ├── home/
    │   │   └── HomeScreen.tsx       # Dashboard: greeting, XP bar, AI card, daily goal, lessons
    │   │
    │   ├── learn/
    │   │   ├── LearnScreen.tsx      # Category grid, lesson list, vocabulary with translations
    │   │   └── OfflineScreen.tsx    # Download packs with offline voice support
    │   │
    │   ├── speak/
    │   │   └── SpeakScreen.tsx      # AI conversation sessions + pronunciation practice
    │   │
    │   ├── community/
    │   │   └── CommunityScreen.tsx  # Leaderboard, speaking clubs, friend challenges
    │   │
    │   └── profile/
    │       └── ProfileScreen.tsx    # Stats, achievements, fluency chart, settings
    │
    ├── components/
    │   └── ui/
    │       ├── GradientButton.tsx   # Reusable gradient button (primary/green/orange/ghost)
    │       ├── Card.tsx             # Glass/gradient/default card container
    │       ├── XPBar.tsx            # Animated XP progress bar
    │       ├── StreakBadge.tsx      # Animated flame streak counter
    │       ├── Waveform.tsx         # Animated audio waveform visualizer
    │       └── ScoreRing.tsx        # SVG circular score ring
    │
    └── utils/
        └── theme.ts                 # Colors, typography, spacing, radius, shadows
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **Expo Go** app on your Android or iOS device (for testing)

### Installation

```bash
# 1. Clone or download the project
cd speakrise

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
# or
expo start
```

### Running on Device

After running `npm start`, scan the QR code with:
- **Android**: Expo Go app
- **iOS**: Camera app or Expo Go

### Running on Emulator

```bash
# Android emulator (requires Android Studio)
npm run android

# iOS simulator (requires Xcode, macOS only)
npm run ios
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Blue | `#1A6BFF` | Primary, AI trust, education |
| Growth Green | `#22C97A` | XP, progress, success |
| Warm Orange | `#FF7C2A` | Streaks, CTAs, achievements |
| Dark BG | `#0A0E1A` | App background |
| Card BG | `#111827` | Card surfaces |

### Typography

- **Display/Headings**: Poppins (Bold 700, SemiBold 600)
- **UI/Buttons**: Poppins (Medium 500)
- **Body/Content**: Nunito (Regular 400, Bold 700)

### Design Philosophy

- Soft gradients + glassmorphism elements
- Rounded corners (16–32px radius)
- Glowing shadow effects for interactive elements
- Dark-first with vibrant accent colors
- Mobile-first, accessibility-conscious layout

---

## 🌐 Language Support

The app currently supports two assistance languages:

| Language | Code | Script |
|----------|------|--------|
| Afaan Oromo | `oromo` | Latin |
| አማርኛ Amharic | `amharic` | Ethiopic (Geez) |

All vocabulary lessons include translations in the user's selected support language. English remains the learning target.

**Coming soon**: Tigrinya, Somali, Swahili, Hausa, French

---

## 🎤 Voice & Offline Features

### Online Mode
- Full microphone recording via `expo-av`
- Text-to-speech playback via `expo-speech`
- AI conversation sessions (connect to Anthropic Claude API for production)
- Real-time pronunciation scoring

### Offline Mode
- Downloadable lesson packs (12–25 MB each)
- **Voice audio included in all offline packs** — pronunciation guides work without internet
- On-device basic speech analysis
- Automatic sync when reconnected
- Smart retry UX for failed connections

---

## 🔌 Connecting the AI API (Production)

The app is pre-wired for the Anthropic Claude API. To enable full AI conversations:

1. Create a backend server (Node.js/Express recommended)
2. Add your `ANTHROPIC_API_KEY` to the server environment
3. Create an endpoint: `POST /api/chat`
4. Update `src/hooks/useVoice.ts` — replace the mock analysis with your API call
5. Update `src/screens/speak/SpeakScreen.tsx` — replace mock AI responses with real API responses

**Example API call** (in your backend):
```javascript
const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic();

const message = await client.messages.create({
  model: 'claude-opus-4-6',
  max_tokens: 1024,
  system: `You are an English speaking coach for African learners. 
           Be encouraging, simple, and patient. 
           Correct mistakes gently and keep conversations practical.`,
  messages: [{ role: 'user', content: userMessage }],
});
```

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo` ~51 | React Native framework |
| `expo-av` | Audio recording and playback |
| `expo-speech` | Text-to-speech (TTS) |
| `expo-linear-gradient` | Gradient UI elements |
| `expo-haptics` | Tactile feedback |
| `expo-file-system` | Offline pack storage |
| `expo-sqlite` | Local database |
| `react-native-reanimated` | Smooth animations |
| `react-native-svg` | Score rings / charts |
| `@react-native-async-storage/async-storage` | User data persistence |
| `@expo-google-fonts/poppins` | Poppins font |
| `@expo-google-fonts/nunito` | Nunito font |

---

## 📲 App Screens

| Screen | Description |
|--------|-------------|
| **Welcome** | Animated splash with logo, AI illustration, auth buttons |
| **Language** | Afaan Oromo / Amharic card selection with glow animation |
| **Name** | Personalized name entry with preview |
| **Level** | English level + learning goals selection |
| **Home** | Dashboard with XP, streak, AI coach card, lessons, achievements |
| **Learn** | Category grid → lesson list → vocabulary with translations |
| **Speak** | AI conversation sessions + pronunciation word practice |
| **Community** | Leaderboard podium, speaking clubs, friend challenges |
| **Profile** | Stats, fluency chart, achievements, settings |
| **Offline** | Download manager with voice-enabled offline packs |

---

## 🎮 Gamification System

- **XP (Experience Points)**: Earned from lessons (+15–25 XP), AI chats (+10 XP/reply), speaking exercises
- **Levels**: Every 500 XP = 1 level up
- **Streaks**: Daily login/practice tracking with flame animation
- **Badges**: Unlockable achievements (First Step, Voice Activated, Week Warrior, etc.)
- **Leaderboard**: Weekly/Monthly/All-time rankings with country flags
- **Daily Goals**: Configurable daily minute targets with progress tracking
- **Speaking Clubs**: Community groups for consistent practice

---

## 💰 Monetization

The app is **completely free for the first 3 months**. After that, a freemium model can be implemented:

- Keep core lessons, basic AI chat, and community features free forever
- Premium tier: unlimited AI sessions, advanced analytics, offline packs, interview prep
- Use `expo-store-review` for in-app rating prompts
- Integrate RevenueCat or Stripe for subscription management

---

## 📁 Adding More Content

### Add New Lessons
Edit `src/data/appData.ts`:
```typescript
export const LESSONS = {
  your_category: [
    {
      id: 'unique_id',
      title: 'Lesson Title',
      type: 'speaking' | 'vocabulary' | 'pronunciation' | 'ai_conversation',
      xp: 20,
      duration: 7,
      completed: false,
      locked: false,
      phrases: [
        { english: 'Hello', oromo: 'Akkam', amharic: 'ሰላም' },
      ],
    },
  ],
};
```

### Add New Language Support
1. Add language to `LANGUAGES` array in `appData.ts`
2. Add translations to lesson `phrases` objects
3. Add daily tips to `DAILY_TIPS` object
4. Update `AppContext.tsx` language type union

---

## 🛡️ Permissions Required

| Permission | Platform | Reason |
|-----------|----------|--------|
| Microphone | iOS + Android | Voice recording for speaking practice |
| Speech Recognition | iOS | Pronunciation analysis |
| Storage Read/Write | Android | Offline pack downloads |

---

## 🏗️ Build for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Submit to stores
eas submit --platform android
eas submit --platform ios
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-language-support`
3. Commit your changes: `git commit -m 'Add Swahili language support'`
4. Push to the branch: `git push origin feature/new-language-support`
5. Open a Pull Request

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 🙏 Built For Africa

SpeakRise is built with love and respect for African learners. The app is designed to be:

- ✅ Accessible on low-end Android devices
- ✅ Optimized for low-bandwidth connections
- ✅ Culturally inclusive and locally relevant
- ✅ Available offline for areas with unstable internet
- ✅ In local languages (Afaan Oromo, Amharic, and more coming)

**"Speak with confidence. Rise with knowledge."** 🌍
