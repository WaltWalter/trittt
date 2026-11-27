import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateUsNavyBodyFat,
  estimateWalkStats,
  formatLatvianNumber,
  getHeroVideoChapter,
  validateContactForm,
} from './tritttLogic';

test('calculateUsNavyBodyFat computes realistic male body fat percentage', () => {
  const bf = calculateUsNavyBodyFat({
    gender: 'male',
    heightCm: 180,
    waistCm: 84,
    neckCm: 38,
  });
  assert.ok(bf >= 14 && bf <= 17, `Expected 14-17%, got ${bf}%`);
});

test('calculateUsNavyBodyFat computes realistic female body fat percentage', () => {
  const bf = calculateUsNavyBodyFat({
    gender: 'female',
    heightCm: 168,
    waistCm: 72,
    neckCm: 33,
    hipCm: 96,
  });
  assert.ok(bf >= 20 && bf <= 26, `Expected 20-26%, got ${bf}%`);
});

test('calculateUsNavyBodyFat handles invalid or extreme inputs safely', () => {
  assert.equal(
    calculateUsNavyBodyFat({ gender: 'male', heightCm: 0, waistCm: 80, neckCm: 38 }),
    0
  );
  assert.equal(
    calculateUsNavyBodyFat({ gender: 'male', heightCm: 180, waistCm: 38, neckCm: 38 }),
    4
  );
});

test('estimateWalkStats derives distance, kcal, minutes, and clamped progress', () => {
  const stats = estimateWalkStats(10000, 10000);
  assert.equal(stats.distanceKm, 7.4);
  assert.equal(stats.kcal, 420);
  assert.equal(stats.activeMinutes, 95);
  assert.equal(stats.progressPercent, 100);

  const overGoal = estimateWalkStats(14500, 10000);
  assert.equal(overGoal.progressPercent, 100);
});

test('formatLatvianNumber uses space thousands separator', () => {
  assert.equal(formatLatvianNumber(8462), '8 462');
  assert.equal(formatLatvianNumber(12450), '12 450');
  assert.equal(formatLatvianNumber(940), '940');
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'nepareizs-epasts',
    message: 'Īss',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Jānis Bērziņš',
    email: 'janis@piemers.lv',
    message: 'Sveiki! Man ir jautājums par Trittt logrīku Android ierīcē.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('getHeroVideoChapter maps playback timestamps to takas, jura, and pilseta', () => {
  assert.equal(getHeroVideoChapter(-1), 'takas');
  assert.equal(getHeroVideoChapter(0), 'takas');
  assert.equal(getHeroVideoChapter(4.79), 'takas');
  assert.equal(getHeroVideoChapter(4.8), 'jura');
  assert.equal(getHeroVideoChapter(7.5), 'jura');
  assert.equal(getHeroVideoChapter(9.2), 'pilseta');
  assert.equal(getHeroVideoChapter(13.9), 'pilseta');
});
