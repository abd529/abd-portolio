// All site content lives here. Edit this file to update the portfolio.

export type ScreenKind = 'macro' | 'workout' | 'community' | 'program' | 'game'
export type PanelKind = 'json' | 'queries' | 'eco' | 'letters'

export interface Link {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  kind: string
  year: string
  role: string
  summary: string
  points: string[]
  stack: string[]
  links: Link[]
  tint: string
  /** Optional real screenshot in /public/shots. Falls back to the drawn screen. */
  shot?: string
  screen?: ScreenKind
  panel?: PanelKind
  stamp?: string
}

export const profile = {
  name: 'Abdullah Ayaz',
  title: 'Software Engineer',
  location: 'Lahore, Pakistan',
  email: 'abdullahayaz529@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdullah-ayaz/',
  github: 'https://github.com/abd529',
  now: 'Lead Engineer at S93 Partner',
  intro:
    'I build mobile products and ship them end to end: the Flutter app, the Go services behind it, and the AI features in between.',
}

export const stats = [
  { value: '6+', label: 'production apps on the App Store and Play Store' },
  { value: '5+', label: 'years building cross-platform mobile apps' },
  { value: '60%', label: 'fewer support tickets after an AI agent I shipped' },
  { value: 'Top 50', label: 'globally, Google Solution Challenge 2022' },
]

export const featured: Project[] = [
  {
    id: 'macropath',
    name: 'MacroPath',
    kind: 'AI meal planner · iOS and Android',
    year: '2026',
    role: 'Lead Engineer. Led the build from scratch.',
    summary:
      'Calculates your macros, builds a daily meal plan around them and syncs the grocery list to Instacart.',
    points: [
      'Led the complete development from an empty repo to a live subscription product on both stores.',
      'Flutter app backed by Go microservices on Google Cloud Run, plus an internal admin panel.',
      'Photo, voice and barcode food logging, with meal plans that adjust when the day changes.',
    ],
    stack: ['Flutter', 'Go', 'Cloud Run', 'Firebase', 'TypeScript'],
    links: [
      { label: 'Website', href: 'https://macropath.ai' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/macro-path/id6749317507' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=ai.macropath' },
    ],
    tint: '#5b5bf0',
    screen: 'macro',
    stamp: 'Built from zero',
  },
  {
    id: 'stndrd',
    name: 'STNDRD',
    kind: 'Fitness app · iOS and Android',
    year: '2024 – now',
    role: 'Software Engineer, S93 Partner',
    summary:
      "The official training app of 6x Mr. Olympia Chris Bumstead: workout programs, nutrition, health tracking and a community.",
    points: [
      'Built the interactive workout interface where members log sets and reps in real time.',
      'Built large parts of the community feature, where members connect and share their training.',
      'The Play Store listing reports 150,000+ members.',
    ],
    stack: ['Flutter', 'Firebase', 'BLoC', 'Cloud Functions'],
    links: [
      { label: 'Website', href: 'https://stndrd.app' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/id1573298047' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=uni.cbum' },
    ],
    tint: '#d9d9d9',
    screen: 'workout',
    stamp: '150K+ members',
  },
  {
    id: 'grounds',
    name: 'Grounds',
    kind: 'Fitness community · iOS and Android',
    year: '2024 – now',
    role: 'Software Engineer, S93 Partner',
    summary:
      "A women's fitness app with trainer-led programs, nutrition tracking, progress tracking and a social community.",
    points: [
      'Worked across the Flutter app and the Go service behind the second version of the community.',
      'Moved community data from Firestore to MongoDB in production.',
      '10K+ downloads on Google Play.',
    ],
    stack: ['Flutter', 'GetX', 'Go', 'MongoDB', 'Firebase'],
    links: [
      { label: 'Website', href: 'https://groundsapp.co' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/grounds-fitness-app-for-women/id6450262705',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=co.groundsapp.grounds',
      },
    ],
    tint: '#e8a0b4',
    screen: 'community',
  },
  {
    id: 'l1ft',
    name: 'L1FT',
    kind: 'Holistic fitness app · iOS and Android',
    year: '2024 – now',
    role: 'Software Engineer, S93 Partner',
    summary:
      "A women's holistic fitness platform, founded by trainer Jenna de Leon.",
    points: ['Feature development and store releases for the Flutter app.'],
    stack: ['Flutter', 'Firebase'],
    links: [
      { label: 'Website', href: 'https://il1ft.com' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/id1557355944' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.reset.reset_fitness',
      },
    ],
    tint: '#c9b79c',
    screen: 'program',
  },
]

export const builds: Project[] = [
  {
    id: 'macro-llm',
    name: 'Macro LLM',
    kind: 'Fine-tuned language model',
    year: '2026',
    role: 'Solo',
    summary:
      'A small model that turns a plain-English meal description into structured calories and macros.',
    points: [
      'Fine-tuned Llama 3.2 3B with LoRA on 28,000 examples built from public food databases.',
      'On 1,000 held-out meals: 99.9% valid JSON, and a median calorie error of about 52 kcal.',
      'Quantised to 4-bit so it runs locally through Ollama.',
    ],
    stack: ['Python', 'Llama 3.2 3B', 'LoRA', 'Ollama'],
    links: [],
    tint: '#7ad6a0',
    panel: 'json',
  },
  {
    id: 'brandbeacon',
    name: 'BrandBeacon',
    kind: 'AI search visibility tool',
    year: '2026',
    role: 'Solo. Built from scratch.',
    summary:
      'Checks whether AI search engines cite your brand, and shows why a competitor gets cited instead.',
    points: [
      'Expands a prompt into the sub-queries an AI search engine would run, then searches each one.',
      'Reports which queries mention you, which domains win the rest, and one concrete fix per gap.',
    ],
    stack: ['Next.js', 'TypeScript', 'Groq', 'Tavily'],
    links: [],
    tint: '#ffb020',
    panel: 'queries',
  },
  {
    id: 'bounce-loop',
    name: 'Bounce Loop',
    kind: 'Arcade game · Android',
    year: '2025',
    role: 'Solo. Built from scratch.',
    summary: 'A paddle-ball arcade game with a two-player mode, live on Google Play.',
    points: [
      'Designed, built and published it myself with the Flame game engine.',
      'Includes ads, analytics and a same-device two-player mode.',
    ],
    stack: ['Flutter', 'Flame', 'AdMob', 'Firebase'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.bounceloop' },
    ],
    tint: '#22e3ee',
    screen: 'game',
  },
  {
    id: 'dyslexic',
    name: 'Dyslexic',
    kind: 'Learning app · Google Solution Challenge',
    year: '2022',
    role: 'Flutter Lead',
    summary: 'A mobile app that helps children with dyslexia practise reading.',
    points: [
      'Led the Flutter build for our university GDSC team.',
      'Placed in the global Top 50 out of 800+ teams.',
    ],
    stack: ['Flutter', 'Firebase'],
    links: [],
    tint: '#b79cff',
    panel: 'letters',
    stamp: 'Top 50 global',
  },
  {
    id: 'climate-care',
    name: 'Climate Care',
    kind: 'Sustainability app',
    year: '2023',
    role: 'Developer',
    summary:
      'Gives people tools to cut their environmental impact and rewards them with points they can redeem for brand coupons.',
    points: [],
    stack: ['Flutter', 'Firebase'],
    links: [{ label: 'GitHub', href: 'https://github.com/abd529/Climate-Care' }],
    tint: '#6fd08c',
    panel: 'eco',
  },
]

export interface Role {
  title: string
  dates: string
  points: string[]
}

export interface Job {
  company: string
  meta: string
  dates: string
  roles: Role[]
}

export const experience: Job[] = [
  {
    company: 'S93 Partner',
    meta: 'Remote · Full-time',
    dates: 'Apr 2024 – Present',
    roles: [
      {
        title: 'Lead Engineer',
        dates: 'Jan 2026 – Present',
        points: [
          'Led a new product from an empty repo to production.',
          'Mentor and manage a team of junior and mid-level developers.',
          'Work with the product team daily to set priorities and act on user feedback.',
          'Built internal dashboards and admin panels that give the team visibility into live apps.',
        ],
      },
      {
        title: 'AI Lead',
        dates: 'Jun 2025 – May 2026',
        points: [
          'Shipped an AI support agent on Gemini 2.5 Flash that cut support tickets by 60%.',
          'Automated server exception monitoring and alerting with Claude.',
          'Set up a daily automated code review of the development branch.',
        ],
      },
      {
        title: 'Software Engineer II',
        dates: 'Jan 2025 – May 2026',
        points: [
          'Architected large Flutter apps on BLoC, Cubit and GetX.',
          'Built reusable component libraries shared across apps.',
        ],
      },
      {
        title: 'Software Engineer, Flutter',
        dates: 'Apr 2024 – May 2026',
        points: [
          "Rebuilt 90% of a core app's onboarding flow, which improved new-user retention.",
          'Wrote and maintained integration tests to keep fast releases stable.',
        ],
      },
    ],
  },
  {
    company: 'Ezeelogix',
    meta: 'Lahore · Part-time',
    dates: 'Nov 2022 – Nov 2023',
    roles: [
      {
        title: 'Associate Mobile App Developer',
        dates: '',
        points: [
          'Shipped and maintained several production apps on both stores, including submissions and reviews.',
          'Implemented deep linking across Android and iOS.',
          'Integrated REST APIs for real-time data.',
        ],
      },
    ],
  },
  {
    company: 'Google Developer Student Clubs',
    meta: 'University of South Asia',
    dates: 'Dec 2021 – Aug 2023',
    roles: [
      {
        title: 'GDSC Lead, then Core Team and Flutter Lead',
        dates: '',
        points: [
          'Led the university chapter for a year, running online and in-person events.',
          'Flutter lead on Dyslexic, a global Top 50 finalist in the Google Solution Challenge 2022.',
        ],
      },
    ],
  },
  {
    company: 'Proghax',
    meta: 'Remote · Part-time',
    dates: 'Jan 2021 – Sep 2022',
    roles: [
      {
        title: 'Flutter Developer',
        dates: '',
        points: [
          'Built 4+ apps end to end with Flutter and Firebase, from concept to store release.',
          'Turned Figma designs into production UI.',
        ],
      },
    ],
  },
]

export const skills = [
  { group: 'Languages', items: ['Dart', 'TypeScript', 'Go', 'Python', 'C++'] },
  { group: 'Mobile', items: ['Flutter', 'BLoC', 'Cubit', 'GetX', 'Flame', 'Integration tests'] },
  { group: 'Backend', items: ['Go services', 'Cloud Run', 'Firebase', 'MongoDB', 'REST APIs'] },
  { group: 'AI', items: ['Gemini', 'Claude', 'LoRA fine-tuning', 'Ollama'] },
]

export const education = {
  degree: 'BSc Computer Science',
  school: 'University of South Asia, Lahore',
  dates: '2020 – 2024',
}

export const certifications = [
  'Introduction to Artificial Intelligence · IBM',
  'Foundations of UX Design · Google',
  'Crash Course on Python · Google',
  'Flutter & Dart: The Complete Guide · Udemy',
]
