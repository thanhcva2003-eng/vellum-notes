import { Note, Folder } from './types';

export const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'The Architecture of Silence: Designing for the Quiet Mind',
    content: 'Today I reflected on the importance of negative space, not just in visual design, but in our daily schedules. We fill every gap with noise, but the most profound insights often arrive in the silence between tasks. The "Vellum" concept for this app was born from this exact realization—the need for a digital canvas that feels as light as air.',
    date: 'OCT 24, 2023',
    type: 'featured',
    category: 'Philosophy',
    isStarred: true
  },
  {
    id: '2',
    title: 'Weekly Grocery List',
    content: 'Organic kale, sourdough starter, almond milk, seasonal stone fruit, and that specific aged balsamic from the market.',
    date: 'YESTERDAY',
    readTime: '2 min read',
    type: 'standard',
    isDraft: true
  },
  {
    id: '3',
    title: 'Project North Star',
    content: 'Defining the core values for the upcoming launch. Integrity, Transparency, and Human-Centricity above all else.',
    date: 'OCT 21',
    type: 'standard',
    category: 'Work',
    isStarred: true
  },
  {
    id: '4',
    title: 'Retreat Photos',
    content: 'Memories from the coastal hiking trip. The lighting was perfect.',
    date: 'OCT 18',
    type: 'visual',
    imageUrl: 'https://picsum.photos/seed/retreat/800/400'
  },
  {
    id: '5',
    title: 'Gift Ideas',
    content: 'Leather journal for Marcus, ceramic vase for Lily...',
    date: 'OCT 15',
    type: 'snippet'
  },
  {
    id: '6',
    title: 'The Philosophy of Organic Minimalism in Architecture',
    content: 'Exploring how Frank Lloyd Wright\'s approach to natural integration continues to influence modern digital product design. The focus remains on "Air" as a structural element rather than just empty space...',
    date: 'JUNE 12, 2023',
    type: 'featured',
    category: 'Design',
    isStarred: true
  },
  {
    id: '7',
    title: 'Linen Texture Study',
    content: 'Research notes for the new UI kit foundation colors and material feel.',
    date: 'MAY 28, 2023',
    type: 'visual',
    imageUrl: 'https://picsum.photos/seed/linen/800/400',
    isStarred: true
  },
  {
    id: '8',
    title: 'Daily Affirmations',
    content: '• Clarity over cleverness.\n• Focus on the essential.\n• Air is your best friend.',
    date: 'APRIL 14, 2023',
    type: 'standard',
    isStarred: true
  }
];

export const MOCK_FOLDERS: Folder[] = [
  {
    id: 'work',
    name: 'Work',
    description: 'Projects, meetings, and strategy',
    noteCount: 48,
    icon: 'Briefcase'
  },
  {
    id: 'personal',
    name: 'Personal',
    description: 'Journals, habits, and growth',
    noteCount: 124,
    icon: 'User'
  },
  {
    id: 'ideas',
    name: 'Ideas',
    description: 'Creative sparks and future plans',
    noteCount: 12,
    icon: 'Lightbulb'
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Itineraries and memory logs',
    noteCount: 35,
    icon: 'Plane'
  }
];
