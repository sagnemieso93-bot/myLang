// src/data/appData.ts

export const LANGUAGES = [
  {
    id: 'oromo',
    label: 'Afaan Oromo',
    nativeLabel: 'Afaan Oromo',
    subtitle: 'Learn English with Afaan Oromo support',
    emoji: '🌿',
    accentColor: '#22C97A',
  },
  {
    id: 'amharic',
    label: 'Amharic',
    nativeLabel: 'አማርኛ (Amharic)',
    subtitle: 'Learn English with Amharic support',
    emoji: '⭐',
    accentColor: '#FFB800',
  },
];

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', description: 'I know very little English', icon: '🌱' },
  { id: 'elementary', label: 'Elementary', description: 'I know basic words and phrases', icon: '🌿' },
  { id: 'intermediate', label: 'Intermediate', description: 'I can have simple conversations', icon: '🌳' },
  { id: 'advanced', label: 'Advanced', description: 'I want to sound more fluent', icon: '🚀' },
];

export const LEARNING_GOALS = [
  { id: 'daily_conversation', label: 'Daily Conversation', icon: '💬' },
  { id: 'job_interview', label: 'Job Interviews', icon: '💼' },
  { id: 'travel', label: 'Travel & Tourism', icon: '✈️' },
  { id: 'business', label: 'Business English', icon: '📊' },
  { id: 'academic', label: 'Academic English', icon: '🎓' },
  { id: 'pronunciation', label: 'Pronunciation', icon: '🎯' },
];

export const LESSON_CATEGORIES = [
  {
    id: 'greetings',
    title: 'Greetings & Introductions',
    icon: '👋',
    color: '#1A6BFF',
    totalLessons: 8,
    completedLessons: 3,
    xp: 120,
  },
  {
    id: 'daily_life',
    title: 'Daily Life & Routines',
    icon: '🌅',
    color: '#22C97A',
    totalLessons: 10,
    completedLessons: 1,
    xp: 200,
  },
  {
    id: 'work',
    title: 'Work & Professional',
    icon: '💼',
    color: '#FF7C2A',
    totalLessons: 12,
    completedLessons: 0,
    xp: 300,
  },
  {
    id: 'shopping',
    title: 'Shopping & Markets',
    icon: '🛒',
    color: '#A855F7',
    totalLessons: 6,
    completedLessons: 0,
    xp: 150,
  },
  {
    id: 'health',
    title: 'Health & Body',
    icon: '🏥',
    color: '#EF4444',
    totalLessons: 8,
    completedLessons: 0,
    xp: 180,
  },
  {
    id: 'travel',
    title: 'Travel & Directions',
    icon: '✈️',
    color: '#06B6D4',
    totalLessons: 9,
    completedLessons: 0,
    xp: 220,
  },
];

export const LESSONS: Record<string, any[]> = {
  greetings: [
    {
      id: 'g1',
      title: 'Hello & How Are You',
      type: 'vocabulary',
      xp: 15,
      duration: 5,
      completed: true,
      locked: false,
      phrases: [
        { english: 'Hello!', oromo: 'Akkam!', amharic: 'ሰላም!' },
        { english: 'How are you?', oromo: 'Akkam jirta?', amharic: 'እንዴት ነህ?' },
        { english: 'I am fine, thank you.', oromo: 'Gaari jira, galatoomi.', amharic: 'ጥሩ ነኝ፣ አመሰግናለሁ።' },
        { english: 'What is your name?', oromo: 'Maqaan kee eenyu?', amharic: 'ስምህ ማን ነው?' },
        { english: 'My name is...', oromo: 'Maqaan koo ...', amharic: 'ስሜ ... ነው' },
      ],
    },
    {
      id: 'g2',
      title: 'Meeting New People',
      type: 'speaking',
      xp: 20,
      duration: 7,
      completed: true,
      locked: false,
      phrases: [
        { english: 'Nice to meet you!', oromo: 'Sin beekuun na gammachiise!', amharic: 'ስታውቀኝ ደስ ብሎኛል!' },
        { english: 'Where are you from?', oromo: 'Eessaa dhufta?', amharic: 'ከየት ነህ?' },
        { english: 'I am from Ethiopia.', oromo: 'Itoophiyaa irraa dhufa.', amharic: 'ከኢትዮጵያ ነኝ።' },
      ],
    },
    {
      id: 'g3',
      title: 'Saying Goodbye',
      type: 'pronunciation',
      xp: 15,
      duration: 5,
      completed: true,
      locked: false,
      phrases: [
        { english: 'Goodbye!', oromo: 'Nagaan turaa!', amharic: 'ሰላም!' },
        { english: 'See you later!', oromo: 'Booda ni walargina!', amharic: 'እስከ ቆየሁ!' },
        { english: 'Have a good day!', oromo: 'Guyyaa gaarii qabaadhu!', amharic: 'መልካም ቀን ይሁንልህ!' },
      ],
    },
    {
      id: 'g4',
      title: 'Formal Introductions',
      type: 'ai_conversation',
      xp: 25,
      duration: 10,
      completed: false,
      locked: false,
    },
    {
      id: 'g5',
      title: 'Informal Greetings',
      type: 'speaking',
      xp: 20,
      duration: 7,
      completed: false,
      locked: true,
    },
  ],
};

export const AI_CONVERSATION_STARTERS = [
  {
    id: 'c1',
    topic: 'Tell me about yourself',
    difficulty: 'Beginner',
    icon: '😊',
    prompt: 'Hi! I\'d love to get to know you. Can you tell me your name and where you are from?',
  },
  {
    id: 'c2',
    topic: 'At a coffee shop',
    difficulty: 'Beginner',
    icon: '☕',
    prompt: 'Welcome to Coffee House! What can I get for you today?',
  },
  {
    id: 'c3',
    topic: 'Job interview practice',
    difficulty: 'Intermediate',
    icon: '💼',
    prompt: 'Good morning! Thank you for coming in. Please have a seat. Can you start by telling me a little about your background?',
  },
  {
    id: 'c4',
    topic: 'Asking for directions',
    difficulty: 'Beginner',
    icon: '🗺️',
    prompt: 'Excuse me, you look lost. Can I help you find something?',
  },
  {
    id: 'c5',
    topic: 'Talking about your city',
    difficulty: 'Elementary',
    icon: '🏙️',
    prompt: 'I\'ve never been to your city before! What is it like? What do you love most about it?',
  },
  {
    id: 'c6',
    topic: 'Discussing your hobbies',
    difficulty: 'Elementary',
    icon: '🎨',
    prompt: 'Everyone has hobbies that they enjoy. What do you like to do in your free time?',
  },
];

export const PRONUNCIATION_WORDS = [
  { word: 'Photograph', phonetic: '/ˈfoʊtəɡræf/', difficulty: 'medium', tip: 'Stress is on the FIRST syllable: FO-to-graph' },
  { word: 'Comfortable', phonetic: '/ˈkʌmftəbəl/', difficulty: 'hard', tip: 'Often pronounced as 3 syllables: CUMF-ter-bul' },
  { word: 'Wednesday', phonetic: '/ˈwɛnzdeɪ/', difficulty: 'hard', tip: 'The D is silent: WENZ-day' },
  { word: 'February', phonetic: '/ˈfɛbjueri/', difficulty: 'medium', tip: 'The first R is often dropped: FEB-yoo-air-ee' },
  { word: 'Specific', phonetic: '/spəˈsɪfɪk/', difficulty: 'medium', tip: 'Stress on the SECOND syllable: spe-SIF-ik' },
  { word: 'Colleague', phonetic: '/ˈkɒliːɡ/', difficulty: 'easy', tip: 'The GUE is silent: COL-eeg' },
];

export const ACHIEVEMENTS = [
  { id: 'first_lesson', title: 'First Step', description: 'Complete your first lesson', icon: '🌱', xp: 50, unlocked: true },
  { id: 'streak_3', title: '3-Day Streak', description: 'Learn 3 days in a row', icon: '🔥', xp: 100, unlocked: true },
  { id: 'streak_7', title: 'Week Warrior', description: 'Learn 7 days in a row', icon: '⚡', xp: 200, unlocked: false },
  { id: 'speak_10', title: 'Voice Activated', description: 'Complete 10 speaking exercises', icon: '🎤', xp: 150, unlocked: false },
  { id: 'perfect_score', title: 'Perfectionist', description: 'Get 100% on any lesson', icon: '💎', xp: 300, unlocked: false },
  { id: 'ai_chat_5', title: 'AI Friend', description: 'Have 5 AI conversations', icon: '🤖', xp: 200, unlocked: false },
];

export const LEADERBOARD = [
  { rank: 1, name: 'Selam T.', xp: 4820, avatar: '👩🏾', streak: 23, country: '🇪🇹' },
  { rank: 2, name: 'Dawit M.', xp: 4210, avatar: '👨🏾', streak: 18, country: '🇪🇹' },
  { rank: 3, name: 'Fatima A.', xp: 3980, avatar: '👩🏿', streak: 15, country: '🇳🇬' },
  { rank: 4, name: 'Kofi B.', xp: 3750, avatar: '👨🏿', streak: 12, country: '🇬🇭' },
  { rank: 5, name: 'Amira H.', xp: 3210, avatar: '👩🏾', streak: 9, country: '🇸🇩' },
  { rank: 6, name: 'You', xp: 2840, avatar: '😊', streak: 7, country: '🇪🇹', isUser: true },
  { rank: 7, name: 'Tigist W.', xp: 2600, avatar: '👩🏾', streak: 6, country: '🇪🇹' },
  { rank: 8, name: 'Yusuf O.', xp: 2100, avatar: '👨🏾', streak: 4, country: '🇸🇴' },
];

export const OFFLINE_PACKS = [
  {
    id: 'pack_greetings',
    title: 'Greetings & Basics',
    description: 'Essential phrases for everyday interactions',
    size: '12 MB',
    lessons: 8,
    includesVoice: true,
    downloaded: true,
    icon: '👋',
    color: '#1A6BFF',
  },
  {
    id: 'pack_daily',
    title: 'Daily Life Essentials',
    description: 'Vocabulary and phrases for daily routines',
    size: '18 MB',
    lessons: 10,
    includesVoice: true,
    downloaded: false,
    icon: '🌅',
    color: '#22C97A',
  },
  {
    id: 'pack_pronunciation',
    title: 'Pronunciation Master',
    description: 'Audio guides for correct English pronunciation',
    size: '25 MB',
    lessons: 15,
    includesVoice: true,
    downloaded: false,
    icon: '🎯',
    color: '#FF7C2A',
  },
  {
    id: 'pack_work',
    title: 'Work & Business',
    description: 'Professional English for the workplace',
    size: '22 MB',
    lessons: 12,
    includesVoice: true,
    downloaded: false,
    icon: '💼',
    color: '#A855F7',
  },
];

export const DAILY_TIPS: Record<string, string[]> = {
  oromo: [
    'Guyyaa guyyaan qooqa haaraa tokko baradhu — yeroo gababaa keessatti fooyya\'ina guddaa argita!',
    'Yeroo bilbilatti dubachuu yaaluu fi yeroo danda\'ametti Afaan Ingliffaan yaadi.',
    'Dogoggora sodaachu dhiisi — dogoggorri barannoo gaarii dha!',
  ],
  amharic: [
    'በየቀኑ አንድ አዲስ ቃል ተማር - ትንሽ ጊዜ ውስጥ ትልቅ መሻሻል ታያለህ!',
    'በስልክህ ላይ ለመናገር ሞክር እና ሲቻል በእንግሊዝኛ አስብ።',
    'ስህተትን አትፍራ - ስህተት ጥሩ ትምህርት ነው!',
  ],
};
