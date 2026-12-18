import test from 'node:test';
import assert from 'node:assert/strict';
import { validateReading } from './evidence-contract.mjs';

const evidence = [{ id: 'bag-open-example', text: '包丢失后仍未找到，重点是未完成的寻找。' }];
const cite = { evidenceId: 'bag-open-example', quote: '包丢失后仍未找到' };
const reading = { summary: '未找回包。', interpretation: '可以反思尚未完成的事。', nextStep: '列出下一步小动作。' };
const sample = citations => JSON.stringify({ ...reading, citations });

test('accepts a verified quote, and accepts explicitly empty citations on a miss', () => {
  assert.equal(validateReading(sample([cite]), evidence).ok, true);
  assert.equal(validateReading(sample([]), []).ok, true);
});

test('rejects inventions, altered quotes and duplicates', () => {
  assert.equal(validateReading(sample([cite]), []).reason, 'unknown_evidence');
  assert.equal(validateReading(sample([{ ...cite, quote: '已经找到失物' }]), evidence).reason, 'quote_mismatch');
  assert.equal(validateReading(sample([cite, cite]), evidence).reason, 'duplicate_evidence');
});

test('rejects prose around JSON or extra fields and missing sections', () => {
  assert.equal(validateReading('以下是解读：' + sample([])).reason, 'invalid_json');
  assert.equal(validateReading(JSON.stringify({ ...reading, citations: [], extra: '无关信息' })).reason, 'invalid_shape');
  assert.equal(validateReading(JSON.stringify({ ...reading, summary: '', citations: [] })).reason, 'invalid_shape');
});
