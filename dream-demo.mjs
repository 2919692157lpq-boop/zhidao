import { dreamSceneCandidates } from "./dream-scenes.mjs";

export function matchExcerpt(raw) {
  const text = String(raw).slice(0, 300);
  const events = [];
  for (const [i, p] of text.split(/[，。！？；,;\n]/u).entries()) {
    const part = p.trim().replace(/^梦见/, "");
    if (!part) continue;
    events.push({ id: i + 1, quote: part, polarity: /没|未|不曾|没有/u.test(part) ? "negated" : "affirmed" });
  }
  return dreamSceneCandidates({ dream: events }).map(({id, label, direction, theme, evidenceIds}) => ({
    id, label, direction, theme, evidence: evidenceIds.map(i => events.find(e => e.id === i)?.quote).filter(Boolean),
  }));
}