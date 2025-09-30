import { Category, CategoryKey } from './types';

export const INITIAL_CATEGORIES: Category[] = [
    // Health
    { key: 'physical', label: 'Physical', group: 'Health', color: 'hsl(160, 70%, 55%)' },
    { key: 'mental', label: 'Mental', group: 'Health', color: 'hsl(160, 70%, 55%)' },
    { key: 'spiritual', label: 'Spiritual', group: 'Health', color: 'hsl(160, 70%, 55%)' },
    // Work
    { key: 'mission', label: 'Mission', group: 'Work', color: 'hsl(210, 80%, 65%)' },
    { key: 'money', label: 'Money', group: 'Work', color: 'hsl(210, 80%, 65%)' },
    { key: 'growth', label: 'Growth', group: 'Work', color: 'hsl(210, 80%, 65%)' },
    // Relationships
    { key: 'family', label: 'Family', group: 'Relationships', color: 'hsl(340, 90%, 65%)' },
    { key: 'friends', label: 'Friends', group: 'Relationships', color: 'hsl(340, 90%, 65%)' },
    { key: 'romantic', label: 'Romantic', group: 'Relationships', color: 'hsl(340, 90%, 65%)' },
    // Personal
    { key: 'joy', label: 'Joy', group: 'Personal', color: 'hsl(45, 100%, 60%)' },
];

export const INITIAL_SCORES: Record<CategoryKey, number> = {
    physical: 5,
    mental: 5,
    spiritual: 5,
    mission: 5,
    money: 5,
    growth: 5,
    family: 5,
    friends: 5,
    romantic: 5,
    joy: 5,
};