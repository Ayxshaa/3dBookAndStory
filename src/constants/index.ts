/**
 * Application constants
 */

// View labels and routes
export const VIEW_LABELS: Record<string, string> = {
  landing: 'Home',
  drafts: 'My Stories',
  scribe: 'Scribe',
  explore: 'Explore',
  reader: 'Reader',
  profile: 'Profile',
};

// App metadata
export const APP_CONFIG = {
  name: 'Lumina Chronicles',
  tagline: 'The Living Grimoire',
  description: 'An immersive platform for transforming memories into illuminated manuscripts',
  version: '1.0.0',
};

// File upload configuration
export const FILE_CONFIG = {
  maxSize: 10 * 1024 * 1024, // 10MB
  supportedFormats: ['pdf', 'markdown', 'txt'],
  acceptedMimeTypes: [
    'application/pdf',
    'text/markdown',
    'text/plain',
    'application/x-markdown',
  ],
};

// AI transformation settings
export const TRANSFORMATION_CONFIG = {
  defaultStyle: 'literary' as const,
  defaultLength: 'medium' as const,
  timeout: 30000, // 30 seconds
  maxRetries: 3,
};

// Animation durations (in ms)
export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
  pageFlip: 800,
};

// Color theme tokens
export const COLOR_TOKENS = {
  primary: '#77592c',
  primaryContainer: '#eac28b',
  onPrimary: '#ffffff',
  secondary: '#864f4f',
  secondaryContainer: '#ffb7b6',
  onSecondary: '#ffffff',
  tertiary: '#76593b',
  surface: '#fff8f0',
  surfaceContainerLow: '#faf3e9',
  surfaceContainerHigh: '#eee7dd',
  surfaceContainerHighest: '#e8e2d8',
  onSurface: '#1e1b15',
  onSurfaceVariant: '#4e453a',
  outlineVariant: '#d2c4b6',
};

// Typography
export const FONT_FAMILIES = {
  sans: '"Inter", ui-sans-serif, system-ui, sans-serif',
  serif: '"Cormorant Garamond", serif',
  headline: '"Noto Serif", serif',
  body: '"Newsreader", serif',
  display: '"Cinzel", serif',
};

// Sample books for library
export const SAMPLE_BOOKS = [
  { title: 'The Gilded Cage', subtitle: 'Book I of the Aethelgard Saga', color: '#5d4216' },
  { title: "Ember's Echo", subtitle: 'A Tale of Last Breath', color: '#6b3838' },
  { title: 'Midnight Alchemist', subtitle: "The Shadow's Recipe", color: '#1e1b15' },
  { title: 'Whisper of Willows', subtitle: 'Annotated Edition', color: '#4e453a' },
];

// Sample reader content
export const SAMPLE_PAGES = [
  {
    chapter: 'IX',
    title: 'The Whispering Archive',
    leftContent:
      'The library of Lumina was not built of stone and mortar, but of memories woven into the very fabric of the air. Elara stepped through the threshold, her boots silent upon the silvered dust. Here, the books did not wait to be read; they hummed with the restless energy of stories seeking a listener.',
    leftContentExtra:
      'Every shelf stretched toward an impossible ceiling, lost in a golden haze where the light of a thousand eternal candles flickered. She reached out a trembling hand, her fingers brushing the spine of a volume bound in what felt like cool moonlight.',
    rightContent:
      'Elara did not pull her hand away. The moonlight binding pulsed beneath her touch, rhythmic as a heartbeat. She had traveled across the Shattered Peaks for this moment—to find the one chronicle that could mend the rift in her people\'s history.',
    rightContentExtra:
      'The air grew colder, smelling of old parchment and ozone. The letters on the neighboring books began to shift, rearranging themselves into warnings she chose to ignore. "The truth is rarely a comfort, child," the Librarian continued.',
    pageNumber: 142,
  },
  {
    chapter: 'X',
    title: 'The Silvered Dust',
    leftContent:
      "The Librarian's voice was like the rustle of dry leaves. He emerged from the shadows between the stacks, his robes a patchwork of forgotten manuscripts. His eyes were not eyes at all, but swirling pools of ink that seemed to reflect every word ever written in the history of Lumina.",
    leftContentExtra:
      '"You seek the Chronicle of the First Dawn," he stated, more than asked. "But are you prepared to pay the price of knowing? Some stories are better left in the dark, where they cannot hurt those who still breathe."',
    rightContent:
      'Elara stood her ground. "My people are dying in the dark. If the truth is a weapon, then I will wield it. If it is a poison, I will drink it. But I will not let our history be erased by the silence of the Void."',
    rightContentExtra:
      'The Librarian sighed, a sound that echoed through the vast halls. He gestured toward a pedestal at the center of the archive. "Then read, child of the Peaks. But remember: once the page is turned, the story belongs to you as much as you belong to it."',
    pageNumber: 144,
  },
  {
    chapter: 'XI',
    title: "The Void's Echo",
    leftContent:
      'The pedestal was cold to the touch, carved from a single block of obsidian that seemed to swallow the light. On it lay the Chronicle of the First Dawn, its pages shimmering with a faint, ethereal glow. Elara felt a pull in her chest, a resonance with the magic bound within the book.',
    leftContentExtra:
      'She began to read, and the world around her dissolved. She was no longer in the archive, but standing on the plains of the First Dawn, watching the sun rise over a world that had never known shadow. The beauty was overwhelming, but underneath it, she could hear the first whispers of the Void.',
    rightContent:
      'The Void was not an absence of light, but a presence of hunger. It had been there from the beginning, waiting for the first crack in the tapestry of creation. Elara realized that the truth she sought was not a weapon to destroy the Void, but a song to keep it at bay.',
    rightContentExtra:
      'She understood now why the Librarian had warned her. To know the song was to become part of it, to stand forever on the edge of the abyss, singing against the silence. It was a burden she would carry for the rest of her days, but it was a burden she accepted gladly.',
    pageNumber: 146,
  },
];
