import { PlayerScore } from './types';

export const GRADES = [
  "Kindergarten",
  "1st Grade",
  "2nd Grade",
  "3rd Grade",
  "4th Grade",
  "5th Grade",
  "6th Grade",
  "7th Grade",
  "8th Grade"
];

// Mock initial data for leaderboard
export const INITIAL_SCORES: PlayerScore[] = [
  { id: '1', name: 'SuperStar', score: 250, grade: '3rd Grade', avatar: '🚀' },
  { id: '2', name: 'BookWorm', score: 210, grade: '5th Grade', avatar: '🐛' },
  { id: '3', name: 'TinyTiger', score: 180, grade: '1st Grade', avatar: '🐯' },
  { id: '4', name: 'BrainyBee', score: 300, grade: '4th Grade', avatar: '🐝' },
  { id: '5', name: 'CoolCat', score: 120, grade: 'Kindergarten', avatar: '🐱' },
];

export const AVATARS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🦄', '🐝', '🐞', '🚀', '⭐'];