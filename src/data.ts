import type { Skill } from './types';

export const CATEGORIES = ['Design', 'Code', 'Music', 'Languages', 'Cooking', 'Fitness', 'Business'];
export const LEVELS: Skill['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

const s = (id: string, title: string, description: string, category: string, level: Skill['level'], userName: string, userRating: number, kind: Skill['kind']): Skill => ({
  id, title, description, category, level, userName, userRating, kind, userId: userName.toLowerCase(), userAvatar: '', createdAt: '2026-11-20',
});

export const SEED: Skill[] = [
  s('1', 'Figma prototyping', 'I can walk you through interactive prototypes and design handoff.', 'Design', 'Advanced', 'Amina Khan', 4.9, 'offer'),
  s('2', 'Beginner Spanish conversation', 'Looking for a patient partner for weekly speaking practice.', 'Languages', 'Beginner', 'Daniel Ortiz', 4.6, 'want'),
  s('3', 'React and TypeScript', 'Components, hooks and typing patterns for real projects.', 'Code', 'Expert', 'Zara Malik', 5.0, 'offer'),
  s('4', 'Acoustic guitar basics', 'Chords, strumming and your first three songs.', 'Music', 'Intermediate', 'Bilal Ahmed', 4.7, 'offer'),
  s('5', 'Sourdough baking', 'I want to learn starter care and shaping from someone experienced.', 'Cooking', 'Beginner', 'Sara Iqbal', 4.8, 'want'),
  s('6', 'Pitch deck feedback', 'Review your startup pitch and tighten the story.', 'Business', 'Advanced', 'Omar Siddiqui', 4.5, 'offer'),
];
