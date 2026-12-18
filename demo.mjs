import { matchExcerpt } from "./dream-demo.mjs";
const el = (id) => document.getElementById(id);
const append = (target, tag, text) => {
  const element = document.createElement(tag);
  element.textContent = text;
  target.append(element);
  return element;
};
const daily = globalThis.MirrorDailyBasis;
el("date").value = daily.today();
function showDay(){
  const value = daily.build(el("date").value);
  const out = el("daily-out");
  out.replaceChildren();
  if (!value) return;
  append(out,"p",value.date+" ｜ 日签指数 "+value.total);
  append(out,"p",value.metrics.map(m=>m.label+" "+m.score).join(" · "));
}
el("daily").addEventListener("submit",e=>{e.preventDefault();showDay();});
showDay();
el("cast").addEventListener("click",()=>{
  const res=globalThis.FusionYijing.cast();
  const out=el("coin-out");
  out.replaceChildren();
  append(out,"p","本卦 · "+res.primary.name+" ｜ "+res.primary.theme);
  append(out,"p",res.relating ? "变卦 · "+res.relating.name+" ｜ "+res.relating.theme : "本次无动爻。");
  const list=append(out,"ol","");
  list.className="gua";
  for(let i=5;i>=0;i--){
    const line=res.lines[i], li=append(list,"li","");
    li.className="yao";
    const glyph=append(li,"span","");
    glyph.className=line.isYang?"yang":"yin";
    glyph.setAttribute("aria-hidden","true");
    append(li,"span","第"+(i+1)+"爻 · "+line.value+" · "+(line.isYang?"阳":"阴")+(line.moving?"（动）":""));
  }
});
const field=el("dream-input");
function match(){
  const out=el("dream-out");
  const chosen=matchExcerpt(field.value);
  out.replaceChildren();
  if(!chosen.length){append(out,"p","没有匹配当前示例库，不附会来源。可试试写清动作和结局。");return;}
  for(const r of chosen){
    append(out,"h3",r.label+" ｜ "+r.direction);
    append(out,"p","命中片段："+r.evidence.join(" / "));
    append(out,"p",r.theme);
  }
}
el("dream").addEventListener("submit",e=>{e.preventDefault();match();});
document.querySelectorAll("[data-example]").forEach(button=>button.addEventListener("click",()=>{field.value=button.dataset.example;match();}));