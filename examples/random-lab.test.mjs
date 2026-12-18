import test from 'node:test';
import assert from 'node:assert/strict';
import { byteToIndex, drawCards, fnv1a, mulberry32 } from './random-lab.mjs';

test('FNV-1a matches known 32-bit vectors', () => {
  assert.equal(fnv1a(''), 0x811c9dc5);
  assert.equal(fnv1a('hello'), 0x4f9f2cab);
});

test('seeded sequence reproduces exactly', () => {
  const a = mulberry32(fnv1a('书签|2026-12-18'));
  const b = mulberry32(fnv1a('书签|2026-12-18'));
  const result = Array.from({ length: 10 }, () => a());
  assert.deepEqual(result, Array.from({ length: 10 }, () => b()));
  assert.equal(new Set(result).size, 10);
});

test('each of 78 indices has exactly three preimages', () => {
  const counts = Array(78).fill(0);
  let rejected = 0;
  for (let x = 0; x < 256; x++) {
    const value = byteToIndex(x, 78);
    if (value === null) rejected++;
    else counts[value]++;
  }
  assert.deepEqual(counts, Array(78).fill(3));
  assert.equal(rejected, 22);
});

test('draws without replacement and consumes a separate orientation byte', () => {
  const bytes = [255, 0, 1, 0, 0];
  assert.deepEqual(drawCards(2, () => bytes.shift()), [{ card: 1, reversed: true }, { card: 2, reversed: false }]);
  assert.throws(() => drawCards(1, () => 255), /exhausted/);
});
