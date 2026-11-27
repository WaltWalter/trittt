export interface BodyFatInput {
  gender: 'male' | 'female';
  heightCm: number;
  waistCm: number;
  neckCm: number;
  hipCm?: number;
}

export interface WalkStats {
  distanceKm: number;
  kcal: number;
  activeMinutes: number;
  progressPercent: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

/**
 * U.S. Navy anthropometric body fat formula (metric centimeters).
 * Clamps result to realistic physiological bounds (4% - 55%).
 */
export function calculateUsNavyBodyFat(input: BodyFatInput): number {
  const { gender, heightCm, waistCm, neckCm, hipCm = 96 } = input;

  if (heightCm <= 0 || neckCm <= 0 || waistCm <= 0) {
    return 0;
  }

  let raw: number;
  if (gender === 'male') {
    const diff = waistCm - neckCm;
    if (diff <= 1) return 4;
    raw =
      495 /
        (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm)) -
      450;
  } else {
    const sum = waistCm + hipCm - neckCm;
    if (sum <= 1) return 8;
    raw =
      495 /
        (1.29579 - 0.35004 * Math.log10(sum) + 0.221 * Math.log10(heightCm)) -
      450;
  }

  if (!Number.isFinite(raw)) {
    return 0;
  }

  const clamped = Math.max(4, Math.min(55, raw));
  return Math.round(clamped * 10) / 10;
}

/**
 * Derives realistic walking distance, energy expenditure, and goal completion
 * from passive daily step counts.
 */
export function estimateWalkStats(steps: number, goal = 10000): WalkStats {
  const safeSteps = Math.max(0, Math.floor(steps));
  const safeGoal = Math.max(1, goal);
  const distanceKm = Math.round(safeSteps * 0.00074 * 10) / 10;
  const kcal = Math.round(safeSteps * 0.042);
  const activeMinutes = Math.round(safeSteps / 105);
  const progressPercent = Math.min(100, Math.round((safeSteps / safeGoal) * 100));

  return {
    distanceKm,
    kcal,
    activeMinutes,
    progressPercent,
  };
}

/**
 * Formats integer numbers with Latvian thin/space thousands grouping (e.g. 8 462).
 */
export function formatLatvianNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Validates the Latvian contact form fields with explicit user-facing messages.
 */
export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Lūdzu, ievadi savu vārdu (vismaz 2 simboli).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Lūdzu, ievadi derīgu e-pasta adresi.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Lūdzu, uzraksti īsu ziņojumu (vismaz 10 simboli).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type HeroVideoChapterId = 'takas' | 'jura' | 'pilseta';

export interface HeroVideoChapter {
  id: HeroVideoChapterId;
  label: string;
  startSec: number;
  seekSec: number;
}

export const HERO_VIDEO_CHAPTERS: readonly HeroVideoChapter[] = [
  { id: 'takas', label: 'Takas', startSec: 0, seekSec: 0.2 },
  { id: 'jura', label: 'Jūra', startSec: 4.8, seekSec: 5.2 },
  { id: 'pilseta', label: 'Pilsēta', startSec: 9.2, seekSec: 9.6 },
];

/**
 * Resolves the active hero montage chapter for a given playback timestamp in seconds.
 */
export function getHeroVideoChapter(currentTimeSec: number): HeroVideoChapterId {
  if (!Number.isFinite(currentTimeSec) || currentTimeSec < 0) {
    return 'takas';
  }
  if (currentTimeSec >= 9.2) {
    return 'pilseta';
  }
  if (currentTimeSec >= 4.8) {
    return 'jura';
  }
  return 'takas';
}

