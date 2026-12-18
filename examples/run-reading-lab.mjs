import { offlineWriter, runReading } from './reading-pipeline.mjs';

const recovered = '梦见包丢了，后来找到了';
const missing = '梦见包丢了，最后没找到';
const cases = [
  ['recovered', recovered, undefined],
  ['not-recovered', missing, undefined],
  ['no-match', '梦见天空出现六个太阳', undefined],
  ['wrong-turn-id', missing, () => offlineWriter([{ id: 'bag-lost-found', label: '找回了包', theme: '不是本轮的依据', text: '不是本轮的依据' }])],
  ['altered-quote', missing, facts => {
    const output = JSON.parse(offlineWriter(facts));
    output.citations[0].quote = '这段话不是原文';
    return JSON.stringify(output);
  }],
];
for (const [name, dream, writer] of cases) {
  const result = runReading(dream, writer);
  console.log(JSON.stringify({ case: name, ...result }));
}
