import test from 'node:test';
import assert from 'node:assert/strict';
import { offlineWriter, runReading } from './reading-pipeline.mjs';

const recovered = '梦见包丢了，后来找到了';
const missing = '梦见包丢了，最后没找到';
test('same imagery with opposite outcomes produces different verified IDs', () => {
  const a = runReading(recovered);
  const b = runReading(missing);
  assert.equal(a.status, 'grounded');
  assert.equal(b.status, 'grounded');
  assert.equal(a.reading.citations[0].evidenceId, 'bag-lost-found');
  assert.equal(b.reading.citations[0].evidenceId, 'bag-lost-not-found');
});
test('a retrieval miss permits reflection but not a citation', () => {
  const result = runReading('梦见天空出现六个太阳');
  assert.equal(result.status, 'no_match');
  assert.deepEqual(result.reading.citations, []);
});
test('a real citation from another turn is still rejected', () => {
  const result = runReading(missing, () => JSON.stringify(runReading(recovered).reading));
  assert.deepEqual(result, { status: 'rejected', evidenceIds: ['bag-lost-not-found'], reason: 'unknown_evidence' });
});
test('same ID with changed wording is rejected', () => {
  const result = runReading(missing, facts => {
    const draft = JSON.parse(offlineWriter(facts));
    draft.citations[0].quote = '不是本轮原句';
    return JSON.stringify(draft);
  });
  assert.equal(result.reason, 'quote_mismatch');
  assert.equal('reading' in result, false);
});
test('a writer cannot omit matched evidence or mutate its source packet', () => {
  assert.equal(runReading(missing, () => offlineWriter([])).reason, 'missing_evidence');
  assert.equal(runReading(missing, facts => {
    facts[0].text = '试图重写来源';
    return offlineWriter(facts);
  }).reason, 'writer_error');
});
