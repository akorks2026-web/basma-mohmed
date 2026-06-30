/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LoveLetter {
  id: string;
  title: string;
  date: string;
  arabicContent: string;
  englishContent: string;
  signature: string;
}

export interface RomanticVow {
  id: string;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  iconName: 'Heart' | 'Sparkles' | 'Star' | 'Flame' | 'Flower' | 'Anchor';
}

export interface InteractiveCat {
  id: string;
  name: string;
  x: number; // percentage width
  y: number; // percentage height
  scale: number;
  rotation: number;
  mood: 'cute' | 'shy' | 'playful' | 'sleeping' | 'happy';
  meowText: string;
  avatarSvg: string;
}
