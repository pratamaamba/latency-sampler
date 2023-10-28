import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

export function normalize(samples) {
  if (!Array.isArray(samples)) throw new TypeError('Expected samples');
  return samples.map(item => {
    if (!Number.isFinite(item.ms) || item.ms < 0) throw new Error('Invalid duration');
    return { ms: item.ms, ok: item.ok === true };
  });
}

export function summarize(samples) {
  const values = normalize(samples);
  const sorted = values.map(x => x.ms).sort((a,b)=>a-b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length ? (sorted.length % 2 ? sorted[mid] : (sorted[mid-1] + sorted[mid]) / 2) : null;
  return { samples: values.length, completed: values.filter(x=>x.ok).length, medianMs: median };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(summarize(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
