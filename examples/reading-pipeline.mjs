import { matchExcerpt } from '../dream-demo.mjs';
import { validateReading } from './evidence-contract.mjs';

// A reproducible stand-in for a writer. It is not an LLM or a network client.
export function offlineWriter(facts) {
  const hit = facts[0];
  return JSON.stringify({
    summary: hit?.label ?? '本轮无意象命中。',
    interpretation: hit?.theme ?? '可从梦里最鲜明的感受谈起，不引用典籍。',
    nextStep: '记下醒来后还记得的一处细节。',
    citations: hit ? [{ evidenceId: hit.id, quote: hit.text }] : [],
  });
}

export function runReading(dream, writer = offlineWriter) {
  const facts = matchExcerpt(dream).map(({ id, label, theme }) => ({ id, label, theme, text: theme }));
  const packet = Object.freeze(facts.map(hit => Object.freeze({ ...hit })));
  const ids = facts.map(({ id }) => id);
  try {
    const check = validateReading(writer(packet), facts);
    if (!check.ok) return { status: 'rejected', evidenceIds: ids, reason: check.reason };
    if (ids.length && !check.output.citations.length) {
      return { status: 'rejected', evidenceIds: ids, reason: 'missing_evidence' };
    }
    return { status: ids.length ? 'grounded' : 'no_match', evidenceIds: ids, reading: check.output };
  } catch {
    return { status: 'rejected', evidenceIds: ids, reason: 'writer_error' };
  }
}
