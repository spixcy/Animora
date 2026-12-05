import { DISCOVERED_MODULES } from './modulesCatalog.generated.js';
import { BUILTIN_ASSETS } from './builtinAssets.js';

export const NAV_LINKS = [
  { label: 'Home', page: 'home', href: '#home' },
  { label: 'Explore', page: 'explore', href: '#explore', highlight: true },
  { label: 'Studio', page: 'studio', href: '#studio' },
  { label: 'Animations', page: 'animations', href: '#animations' },
  { label: 'Community', page: 'community', href: '#community' },
];

// Combined live catalog: all 36 discovered HTML modules + real built-in Animora assets
export const ALL_ASSETS = [...DISCOVERED_MODULES, ...BUILTIN_ASSETS];

// Category metadata for Little Pathways sidebar & Homepage category grid (counts computed dynamically)
export const CATEGORY_DEFINITIONS = [
  { id: 'All Assets', title: 'All Assets', icon: '✿', tone: 'matcha', description: 'Every module, widget, and cozy piece' },
  { id: '3D Buttons', title: '3D Buttons', icon: '🐾', tone: 'sky', description: 'Three.js character navs & sakuga buttons' },
  { id: 'Cozy 3D Animals', title: 'Cozy 3D Animals', icon: '🐸', tone: 'butter', description: '3D animal sticker buttons with squash-and-stretch & VFX' },
  { id: 'UI Kits', title: 'UI Kits', icon: '🎨', tone: 'lavender', description: 'Complete multi-component aesthetic kits & design systems' },
  { id: 'Animated Text', title: 'Animated Text', icon: '⌨️', tone: 'matcha', description: 'Typing companions perched on inputs' },
  { id: 'Hover Effects', title: 'Hover Effects', icon: '✨', tone: 'peach', description: 'Mood strands & interactive hover craft' },
  { id: 'Text Buttons', title: 'Text Buttons', icon: '🫧', tone: 'lavender', description: 'Caret-tracked kinetic canvas inputs' },
  { id: 'Toggle Buttons', title: 'Toggle Buttons', icon: '🌗', tone: 'butter', description: '2D & 3D animated day/night switches' },
  { id: 'Buttons', title: 'Buttons', icon: '🔘', tone: 'sky', description: 'Tactile pills, stickers & push states' },
  { id: 'Cards', title: 'Cards', icon: '▤', tone: 'butter', description: 'Storybook cards & buddy profiles' },
  { id: 'Navigation', title: 'Navigation', icon: '⌘', tone: 'matcha', description: 'Leafy tabs & soft navigation controls' },
  { id: 'Inputs', title: 'Inputs', icon: '✎', tone: 'peach', description: 'Rounded fields, checkboxes & forms' },
  { id: 'Loaders', title: 'Loaders', icon: '🌀', tone: 'matcha', description: 'Patient pond loaders & spinners' },
  { id: 'Feedback', title: 'Feedback', icon: '💬', tone: 'blush', description: 'Toasts, tooltips & sleepy empty states' },
  { id: 'Animations', title: 'Animations', icon: '✦', tone: 'butter', description: '3D Froggy diorama & spring motion' },
  { id: 'Widgets', title: 'Widgets', icon: '☕', tone: 'blush', description: 'Pomodoro, music, mood & weather tiles' },
  { id: 'Backgrounds', title: 'Backgrounds', icon: '🧺', tone: 'lavender', description: 'Pure-CSS gingham, dots & floral patterns' },
  { id: 'SVGs', title: 'SVGs', icon: '❀', tone: 'peach', description: 'Crisp vector dividers & stickers' },
  { id: 'Illustrations', title: 'Illustrations', icon: '🏷️', tone: 'peach', description: 'Studio sticker badges & doodles' },
  { id: 'Design Tokens', title: 'Design Tokens', icon: '🎨', tone: 'butter', description: 'Warm Animora color & shadow tokens' },
];

export function getCategoryCounts(assets = ALL_ASSETS) {
  const counts = { 'All Assets': assets.length };
  for (const item of assets) {
    counts[item.category] = (counts[item.category] || 0) + 1;
  }
  return counts;
}

export const CATEGORIES = CATEGORY_DEFINITIONS.filter((c) => c.id !== 'All Assets').map((cat) => {
  const counts = getCategoryCounts();
  return {
    ...cat,
    countNum: counts[cat.id] || 0,
    count: `${counts[cat.id] || 0} ${counts[cat.id] === 1 ? 'asset' : 'assets'}`,
  };
});

// Highlighted homepage category tiles (top 8 craft groups with real counts)
export const HOMEPAGE_CATEGORIES = [
  '3D Buttons',
  'Toggle Buttons',
  'Text Buttons',
  'Animated Text',
  'Hover Effects',
  'Buttons',
  'Widgets',
  'Animations',
].map((id) => CATEGORIES.find((c) => c.id === id)).filter(Boolean);

// Featured drops shown on the homepage (mix of real modules + built-in classics)
export const FEATURED_RESOURCE_IDS = [
  '3d-buttons-pip-the-frog-sakuga-navigation-playground-2-html',
  'toggle-buttons-2d-animated-frog-day-night-ui-toggle-switch-html',
  'animated-text-froggy-typing-companion-html',
  'text-buttons-bubbleui-bubble-pop-input-docs-playground-html',
  'hover-ui-cozy-critter-mood-strands-multi-animal-interactive-vector-lineup-html',
  'frog-three-js-froggy-3d-mascout-html',
  'frog-bounce',
  'little-pomodoro',
];

export const FEATURED_RESOURCES = FEATURED_RESOURCE_IDS.map((id) =>
  ALL_ASSETS.find((a) => a.id === id),
).filter(Boolean);

export const UI_KIT_ASSETS = ALL_ASSETS.filter((a) => a.category === 'UI Kits');

export const COLLECTIONS = [
  {
    id: 'sakuga-critter-navs',
    badge: 'Module Spotlight ✦',
    subtitle: `3D INTERACTIVE COLLECTION • ${getCategoryCounts()['3D Buttons'] || 0} ASSETS`,
    title: '3D Critter Sakuga Navs',
    description:
      'Three.js pill navigation bars featuring Pip the Frog, Mochi the Cat, Buzzy the Honeybee, Sunny the Puppy, and friends with spring-physics jumps.',
    tags: ['Three.js', 'HTML/CSS/JS', 'Interactive 3D'],
    targetCategory: '3D Buttons',
    accent: 'matcha',
    visual: 'matcha',
  },
  {
    id: 'day-night-toggles',
    badge: 'Fan Favorite ♡',
    subtitle: `ANIMATED SWITCHES • ${getCategoryCounts()['Toggle Buttons'] || 0} ASSETS`,
    title: 'Day & Night Critter Toggles',
    description:
      'Hand-crafted 2D and 3D animated switches with cursor-tracking eyes, Web Audio croaks, and smooth daylight-to-moonlight transitions.',
    tags: ['Zero Deps (2D)', 'Keyboard Ready', 'Canvas + SVG'],
    targetCategory: 'Toggle Buttons',
    accent: 'butter',
    visual: 'motion',
  },
];

export const TICKER_ITEMS = [
  `${ALL_ASSETS.length} Handcrafted Assets`,
  '3D Sakuga Buttons',
  'Day/Night Toggles',
  'Typing Companions',
  'Kinetic Inputs',
  'Visual Component Studio',
];
