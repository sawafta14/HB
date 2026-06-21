export type ActiveScreen = 'opening' | 'gift' | 'slides' | 'timeline' | 'final';

export interface BirthdayMessage {
  id: number;
  text: string;
  emoji: string;
  color: string; // Tailwind gradient classes
  accent: string; // Tailwind text color
  decoType: 'balloon' | 'heart' | 'star' | 'cupcake' | 'sparkle' | 'gift' | 'rose' | 'butterfly' | 'rainbow' | 'crown';
}
