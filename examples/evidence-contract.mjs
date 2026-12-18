// Teaching boundary: provenance validation, not truth or semantic entailment.
const textKeys = ['summary', 'interpretation', 'nextStep'];

export function validateReading(raw, allowed = []) {
  const fail = reason => ({ ok: false, reason });
  if (typeof raw !== 'string' || raw.length > 20_000) return fail('input_size');
  let output;
  try { output = JSON.parse(raw); } catch { return fail('invalid_json'); }
  if (!output || typeof output !== 'object' || Array.isArray(output) ||
      Object.keys(output).length !== 4 ||
      !textKeys.every(key => typeof output[key] === 'string' && output[key].trim().length > 0 && output[key].length <= 1800) ||
      !Array.isArray(output.citations) || output.citations.length > 4) return fail('invalid_shape');
  const lookup = new Map(allowed.map(row => [row.id, row.text]));
  const seen = new Set();
  for (const cite of output.citations) {
    if (!cite || typeof cite !== 'object' || Array.isArray(cite) || Object.keys(cite).length !== 2 ||
        typeof cite.evidenceId !== 'string' || typeof cite.quote !== 'string') return fail('invalid_citation');
    const { evidenceId, quote } = cite;
    if (!lookup.has(evidenceId)) return fail('unknown_evidence');
    if (seen.has(evidenceId)) return fail('duplicate_evidence');
    if (quote.trim() !== quote || quote.length < 4 || quote.length > 180 ||
        typeof lookup.get(evidenceId) !== 'string' || !lookup.get(evidenceId).includes(quote)) return fail('quote_mismatch');
    seen.add(evidenceId);
  }
  return { ok: true, output };
}
