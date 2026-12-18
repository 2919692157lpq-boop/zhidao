import test from "node:test";
import assert from "node:assert/strict";
import "./daily-basis.js";
import "./fusion-yijing.js";
import { matchExcerpt } from "./dream-demo.mjs";

test("date is repeatable and scores are within range", () => {
  const v=globalThis.MirrorDailyBasis.build("2026-12-18");
  assert.deepEqual(v,globalThis.MirrorDailyBasis.build("2026-12-18"));
  assert.equal(v.metrics.length,4);
  assert.ok(v.metrics.every(m=>m.score>=0&&m.score<=100));
  assert.equal(globalThis.MirrorDailyBasis.build("2026-02-31"),null);
});
test("all 64 hexagrams are unique; moving lines change the correct trigram",()=>{
  const f=globalThis.FusionYijing.fromLines;
  const ids=new Set(Array.from({length:64},(_,a)=>f(Array.from({length:6},(_,i)=>a&(1<<i)?7:8)).primary.number));
  assert.equal(ids.size,64);
  assert.equal(f([7,7,7,7,7,7]).primary.number,1);
  assert.equal(f([8,8,8,8,8,8]).primary.number,2);
  assert.equal(f([9,7,7,7,7,7]).relating.number,44);
  assert.throws(()=>f([5,8,8,8,8,8]));
});
test("dream outcomes are distinguished and no match is explicit",()=>{
  assert.equal(matchExcerpt("梦见包丢了，后来找到了")[0]?.id,"bag-lost-found");
  assert.equal(matchExcerpt("梦见包丢了，最后没找到")[0]?.id,"bag-lost-not-found");
  assert.deepEqual(matchExcerpt("梦见天空出现六个太阳"),[]);
});