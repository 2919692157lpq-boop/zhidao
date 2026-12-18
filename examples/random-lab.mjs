import { randomBytes } from 'node:crypto';
import { pathToFileURL } from 'node:url';

// FNV-1a on UTF-8 bytes; version and delimit input separately at the call site.
export function fnv1a(text) {
  let h = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(text)) h = Math.imul(h ^ byte, 0x01000193);
  return h >>> 0;
}

// Mulberry32: deterministic demonstration only, not cryptographic.
export function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let v = Math.imul(state ^ (state >>> 15), state | 1);
    v ^= v + Math.imul(v ^ (v >>> 7), v | 61);
    return (v ^ (v >>> 14)) >>> 0;
  };
}

export function byteToIndex(byte, size) {
  if (!Number.isInteger(size) || size < 1 || size > 256) throw new RangeError('invalid pool size');
  if (!Number.isInteger(byte) || byte < 0 || byte > 255) throw new RangeError('invalid byte');
  return byte < 256 - (256 % size) ? byte % size : null;
}

export function drawCards(count, nextByte = () => randomBytes(1)[0]) {
  if (!Number.isInteger(count) || count < 1 || count > 78) throw new RangeError('invalid draw count');
  const pool = Array.from({ length: 78 }, (_, i) => i + 1);
  return Array.from({ length: count }, () => {
    let index = null;
    // Bounded retries keep injected test sources from hanging the process.
    for (let tries = 0; tries < 64 && index === null; tries++) index = byteToIndex(nextByte(), pool.length);
    if (index === null) throw new Error('random source exhausted');
    const card = pool.splice(index, 1)[0];
    return { card, reversed: byteToIndex(nextByte(), 2) === 1 };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const next = mulberry32(fnv1a(JSON.stringify(['demo-v1', '2026-12-18'])));
  console.log('可复现序列:', next(), next(), next());
  console.log('独立随机、不放回:', drawCards(3));
}
