import { readFileSync } from 'node:fs';

export function normalize(samples) {
  if (!Array.isArray(samples)) throw new TypeError('Expected samples');
  return samples.map(item => {
    if (!Number.isFinite(item.ms) || item.ms < 0) throw new Error('Invalid duration');
    return { ms: item.ms, ok: item.ok === true };
  });
}

