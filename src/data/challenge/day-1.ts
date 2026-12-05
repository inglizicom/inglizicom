/**
 * English Shortcut, the 30-day speaking challenge: what Day 1 adds to LA KAART
 * Lesson 1. The words, the conversation and its recorded audio come from the
 * book; this file holds only the listening questions, the speaking prompts and
 * the YouTube videos chosen for shadowing. Videos play in YouTube's own player
 * (nothing is downloaded or re-uploaded), so a video its owner removes simply
 * stops playing: keep a second one.
 */

export interface ListenQuestion { q: string; ar: string; choices: string[]; answer: number }
export interface SpeakPrompt { q: string; ar: string; model: string }
export interface ShadowVideo { id: string; title: string; by: string; minutes: number }

/** About the first conversation of Lesson 1, "At a café". */
export const DAY1_QUESTIONS: ListenQuestion[] = [
  { q: 'What is the woman’s name?', ar: 'ما اسم المرأة؟', choices: ['Salma', 'Hind', 'Sara'], answer: 1 },
  { q: 'How is Samir?', ar: 'كيف حال سمير؟', choices: ['He is fine.', 'He is tired.', 'He is sad.'], answer: 0 },
  { q: 'What does Samir say at the end?', ar: 'ماذا يقول سمير في الأخير؟', choices: ['Good night', 'Welcome', 'See you later'], answer: 2 },
]

/** I / you questions only, as in the book's first six lessons. */
export const DAY1_PROMPTS: SpeakPrompt[] = [
  { q: 'Hi! How are you?', ar: 'كيف حالك؟', model: 'I’m fine, thanks. And you?' },
  { q: 'What’s your name?', ar: 'ما اسمك؟', model: 'My name is …' },
  { q: 'How do you spell your name?', ar: 'كيف تتهجّى اسمك؟', model: 'For example: W-A-L-I-D' },
]

export const DAY1_VIDEOS: ShadowVideo[] = [
  { id: 'MR3WV6tedjo', title: 'Introduce yourself in English · A1', by: 'English Practice Lab', minutes: 4 },
  { id: 'saKkdTxiMCA', title: 'How to Introduce Yourself · slow shadowing', by: 'Speak English Podcast', minutes: 15 },
]
