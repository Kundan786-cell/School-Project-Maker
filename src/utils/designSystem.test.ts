import test from 'node:test';
import assert from 'node:assert/strict';
import { cn } from './cn';
import {
  buildAriaDescribedBy,
  getBadgeClasses,
  getButtonClasses,
  getCardClasses,
  getContainerClasses,
} from './designSystem';

test('cn filters falsy values and trims valid class strings', () => {
  assert.equal(cn('px-4', false, undefined, 'py-2', '  '), 'px-4 py-2');
});

test('getButtonClasses applies variant, size, and fullWidth tokens', () => {
  const primary = getButtonClasses('primary', 'md', false);
  assert.ok(primary.includes('bg-primary-700'));
  assert.ok(primary.includes('min-h-11'));
  assert.ok(!primary.includes('w-full'));

  const wideOutline = getButtonClasses('outline', 'lg', true, 'mt-4');
  assert.ok(wideOutline.includes('border-border-strong'));
  assert.ok(wideOutline.includes('min-h-12'));
  assert.ok(wideOutline.includes('w-full'));
  assert.ok(wideOutline.includes('mt-4'));
});

test('getBadgeClasses uses clean rectangular corners and semantic tokens', () => {
  const successBadge = getBadgeClasses('success', 'md');
  assert.ok(successBadge.includes('rounded-md'));
  assert.ok(successBadge.includes('bg-success-50'));
  assert.ok(successBadge.includes('text-success-700'));
});

test('getCardClasses and getContainerClasses return expected structural tokens', () => {
  const card = getCardClasses('interactive', 'lg');
  assert.ok(card.includes('rounded-xl'));
  assert.ok(card.includes('hover:border-border-strong'));
  assert.ok(card.includes('p-6 sm:p-8'));

  const narrowContainer = getContainerClasses('narrow');
  assert.ok(narrowContainer.includes('max-w-4xl'));
  assert.ok(narrowContainer.includes('px-4 sm:px-6 lg:px-8'));
});

test('buildAriaDescribedBy joins present IDs or returns undefined', () => {
  assert.equal(buildAriaDescribedBy(undefined, false, ''), undefined);
  assert.equal(buildAriaDescribedBy('field-hint', 'field-error'), 'field-hint field-error');
  assert.equal(buildAriaDescribedBy('field-hint', undefined), 'field-hint');
});
