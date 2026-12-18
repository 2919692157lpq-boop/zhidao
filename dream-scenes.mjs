// Original editorial interpretations of dream events. These cues are possible
// associations, not entries from a source text or predictions about real events.
const scenes = {
  snakeBitten: {
    id: "snake-chase-bitten", label: "被蛇追赶并被咬到", direction: "逼近变成接触",
    trends: ["实际被咬"], theme: "追赶转为实际被咬。可以联想到原先只是逼近的事，现在已经碰到边界，需要回应具体发生的一步。",
  },
  snakeUnbitten: {
    id: "snake-chase-not-bitten", label: "被蛇追赶但没被咬到", direction: "尚有缓冲",
    trends: ["没有被咬"], theme: "虽然被追赶，最后没有被咬。可以留意逼近和接触之间的距离，从尚有缓冲的地方考虑接下来的选择。",
  },
  snakeOpen: {
    id: "snake-chase-open", label: "被蛇追赶", direction: "局面未明",
    trends: ["结局未交代"], theme: "梦中写了追赶，结局未交代。可以从被迫留意身后、改变行进节奏的动作谈起，保留结局的不确定。",
  },
  bagFound: {
    id: "bag-lost-found", label: "丢失的包重新找到", direction: "失而复得",
    trends: ["已经找回"], theme: "丢失的同一只包已经找回。可以联想到恢复对一件具体事物的掌握，重点是变化中的转折，而非只看丢失。",
  },
  bagUnfound: {
    id: "bag-lost-not-found", label: "丢失的包仍没找到", direction: "仍待找回",
    trends: ["仍未找到"], theme: "包丢失后仍未找到。可以联想到事情还没重新归位，将留意点放在目前找到了哪一步。",
  },
  bagOpen: {
    id: "bag-lost-open", label: "包丢失", direction: "恢复情况未明",
    trends: ["只写丢失"], theme: "这里只写丢失，未交代找回或放弃。可以联想到原先随手可用的东西突然不在原处，停在这个变化上。",
  },
  childPlay: {
    id: "child-playing", label: "孩子在玩耍", direction: "容得下试一试",
    trends: ["孩子在玩"], theme: "画面里孩子在玩，可以联想到一个容得下探索和反复尝试的空间，不借此推断孩子的性格或现实状态。",
  },
  childSick: {
    id: "child-explicitly-sick", label: "梦中明确写孩子生病", direction: "放慢以照料",
    trends: ["照料节奏"], theme: "沿着梦里孩子需要照料这一画面，可以联想到让某件需要维护的事放慢节奏。只谈梦中的照料节奏，不判断现实身体状况。",
  },
  pickupClosed: {
    id: "pickup-door-closed", label: "等候时取件柜门仍未打开", direction: "卡在进入的条件",
    trends: ["柜门未开"], theme: "等候已经发生，柜门未开。可以联想到准备和入口条件分属两步，需要先看当下能不能进行下一步。",
  },
  pickupOpened: {
    id: "pickup-door-opened", label: "等候后取件柜门打开", direction: "入口条件有变化",
    trends: ["柜门已经打开"], theme: "等候后柜门已经打开，可以沿着等待转入可以行动的那一刻来理解。没有写取件结果时，只说门已打开。",
  },
  draftUnsubmitted: {
    id: "draft-saved-unsubmitted", label: "内容保存但未提交", direction: "准备完成，交接待办",
    trends: ["仍未提交"], theme: "保存已经发生，内容仍未提交。可以联想到手里的准备工作与真正交接之间，尚有一个动作要确认。",
  },
  draftSubmitted: {
    id: "draft-saved-submitted", label: "内容保存并完成提交", direction: "从准备进入交接",
    trends: ["提交已发生"], theme: "从保存到提交已发生，可以联想到把掌握在自己手里的东西交到下一环。梦里只确认提交，不补写审阅结果。",
  },
  draftOpen: {
    id: "draft-saved-open", label: "内容已保存", direction: "准备动作留有记录",
    trends: ["已保存"], theme: "这里写了已保存，尚未交代是否提交。可以联想到先留下一份可回头查看的准备成果。",
  },
  classMissed: {
    id: "class-missed", label: "没有赶上课", direction: "遇到错开的时点",
    trends: ["错过上课时点"], theme: "画面确实错过上课时点，可以联想到个人行动的节奏和外部安排错开。主要看时间条件，不从迟到断定能力或用心。",
  },
  ownRecovered: {
    id: "own-object-recovered", label: "找回自己的物品", direction: "重新拿到手",
    trends: ["拿回自己的东西"], theme: "梦中拿回自己的东西，可以联想到重新取得一项可直接使用的资源。原文未写丢失经过时，不补造经过。",
  },
};

const scriptForms = new Map(Object.entries({
  夢: "梦", 見: "见", 條: "条", 著: "着", 趕: "赶", 沒: "没", 並: "并", 終: "终", 總: "总", 經: "经",
  來: "来", 書: "书", 錢: "钱", 續: "续", 轉: "转", 兒: "儿", 遊: "游", 戲: "戏", 場: "场",
  裡: "里", 後: "后", 卻: "却", 櫃: "柜", 門: "门", 關: "关", 開: "开", 遞: "递", 業: "业",
  檔: "档", 報: "报", 論: "论", 遲: "迟", 錯: "错", 過: "过", 課: "课", 節: "节", 鑰: "钥",
  證: "证", 機: "机", 鏡: "镜", 傘: "伞", 丟: "丢", 發: "发", 燒: "烧", 熱: "热", 遺: "遗", 牠: "它", 還: "还", 頭: "头",
}));
const whole = pattern => new RegExp(`^(?:${pattern})$`, "u");
const emphasis = "(?:头一回|一开始|又|也|已经|终于|的确|一直|始终|最终|最后|后来|还是|仍然|仍|先|总算)*";
const ownership = "(?:(?:我|自己)的)?";
const denial = "(?:还没(?:有)?|没(?:有)?|并未|不曾|未曾|并没|未)";
const snake = "(?:(?:一条|这条|那条))?(?:黑色|白色|黑|白|大|小|毒|花斑|眼镜|蟒)?蛇";
const chase = whole(`(?:我|自己)?被${snake}${emphasis}(?:在后面)?追(?:赶|逐|着跑|着)?|${snake}${emphasis}(?:在我身后)?追(?:赶|逐|着)?我(?:跑)?|${snake}${emphasis}在我身后追(?:赶|逐)?`);
const bite = whole(`(?:${snake}|它)?${emphasis}咬(?:到|着|住|中)?了?我了?|我?${emphasis}被(?:${snake}|它)?咬(?:到|着|住|中)?了?`);
const noBite = whole(`(?:${snake}|它|我)?${emphasis}${denial}(?:能|有被|被)?(?:${snake}|它)?咬(?:到|着|住|中)?(?:我|自己)?`);

const bagName = "手提包|帆布包|钱包|书包|背包|挎包|包";
const bagLost = [
  whole(`${ownership}(${bagName})${emphasis}(?:不见了|丢了|掉了|遗失了|被我弄丢了)`),
  whole(`我(?:把)?${ownership}(${bagName})${emphasis}(?:弄丢了|落下了|丢了)`),
  whole(`我${emphasis}(?:丢了|丢失了|弄丢了|遗失了)${ownership}(${bagName})`),
];
const bagFound = [
  whole(`${ownership}(${bagName})${emphasis}(?:找到了|找回来了|找回了)`),
  whole(`我?${emphasis}(?:找到了|找回了|寻回了|拿回了)${ownership}(${bagName})`),
  whole(`我?${emphasis}(?:找到了|找回来了|找回了|寻回了|拿回了)(?:它)?`),
];
const unfoundBagAction = `${denial}(?:能)?(?:找到|找回来?|寻回来?)`;
const bagUnfound = [
  whole(`${ownership}(${bagName})${emphasis}${unfoundBagAction}`),
  whole(`我?${emphasis}${unfoundBagAction}${ownership}(${bagName})`),
  whole(`我?${emphasis}${unfoundBagAction}(?:它)?`),
];

const child = "(?:(?:我的?|我家的?|一个|那位|那个|这个)?(?:小孩|孩子)|我(?:的)?(?:儿子|女儿))";
const childPlay = whole(`${child}${emphasis}(?:正|正在|在)?(?:开心地)?(?:玩耍|玩着|玩|做游戏)|${child}${emphasis}在(?:空地|草地|操场|公园|院子|家|学校|教室)(?:上|里)?(?:正|正在|在)?(?:玩耍|玩着|玩|做游戏)`);
const childSick = whole(`${child}${emphasis}(?:生病了|生病|生了病|病了|发烧了|发烧|发热了|发热)`);
const waiting = whole(`(?:我|自己)?(?:站|坐|等|守)?在(?:智能)?(?:快递柜|取件柜)(?:前面|前|旁边?)${emphasis}(?:等(?:着|待)?|守着)`);
const doorClosed = whole(`(?:小柜门|柜门|门)${emphasis}(?:${denial}(?:有)?(?:打开|开启|开)|关着|关上了|关闭着)`);
const doorOpened = whole(`(?:小柜门|柜门|门)${emphasis}(?:打开了|开了|开启了)`);
const sameDoorOpened = whole(`${emphasis}(?:打开了|开了|开启了)`);

const draftName = "报名表|作业|文件|文档|表格|报告|论文|草稿";
const draftSaved = [
  whole(`(?:我(?:把)?)?${ownership}(${draftName})${emphasis}(?:保存了|保存成功|存下了|存好了|保存)`),
  whole(`我${emphasis}(?:保存了|存下了|存好了)${ownership}(${draftName})`),
];
const submit = "(?:成功)?(?:提交|上交|交上去|交上|交掉)了?";
const draftSubmitted = [
  whole(`${ownership}(${draftName})${emphasis}${submit}`),
  whole(`我?${emphasis}${submit}${ownership}(${draftName})`),
  whole(`我?${emphasis}${submit}`),
];
const draftUnsubmitted = [
  whole(`${ownership}(${draftName})${emphasis}${denial}(?:能)?(?:提交|上交|交上去|交上)`),
  whole(`我?${emphasis}${denial}(?:能)?(?:提交|上交|交上去|交上)${ownership}(${draftName})`),
  whole(`我?${emphasis}${denial}(?:能)?(?:提交|上交|交上去|交上)`),
];

const lesson = "(?:了)?(?:(?:一|这|那)(?:节|堂|门))?(?:上)?课(?:程)?";
const classMissed = whole(`(?:我|自己)?${emphasis}(?:错过${lesson}|没有?赶上${lesson}|没能赶上${lesson})`);
const belonging = `(?:手机|钥匙|门禁卡|学生证|眼镜|雨伞|耳机|笔记本|${bagName})`;
const ownRecovered = whole(`我?${emphasis}(?:找到了|找回了|拿回了|取回了)(?:我|自己)的${belonging}|(?:我|自己)的${belonging}${emphasis}(?:找回来了|找到了|拿回来了)`);

function normalize(quote) {
  return Array.from(quote.normalize("NFKC"), letter => scriptForms.get(letter) ?? letter).join("")
    .replace(/[\s。！!]+/gu, "")
    .replace(/^(?:(?:我(?:昨晚|昨天|刚才)?|昨晚|昨天)?梦(?:见|到)(?:了)?|(?:在)?梦(?:里|中)|(?:我)?(?:看到|看见)(?:了)?)*/u, "");
}

function eventName(event, patterns, polarity) {
  if (!event || event.polarity !== polarity) return null;
  for (const pattern of patterns) {
    const match = pattern.exec(event.text);
    if (match) return match[1] ?? "";
  }
  return null;
}

function isEvent(event, pattern, polarity) {
  return event?.polarity === polarity && pattern.test(event.text);
}

function adjacentOutcome(events, index, confirmed, denied) {
  const next = events[index + 1];
  if (confirmed(next)) return { outcome: "confirmed", evidence: [next] };
  if (!denied(next)) return { outcome: "unknown", evidence: [] };
  // An explicit later success can follow the first unsuccessful action.
  const after = events[index + 2];
  if (confirmed(after, next)) return { outcome: "confirmed", evidence: [next, after] };
  return { outcome: "denied", evidence: [next] };
}

function namesMatch(initialName, laterName) {
  return laterName === "" || laterName === initialName;
}

export function dreamSceneCandidates(sources) {
  if (!Array.isArray(sources?.dream)) return [];
  const events = sources.dream.map(({ id, quote, polarity }) => ({ id, text: normalize(quote), polarity }));
  const matches = [];
  function add(scene, ...evidence) {
    if (!matches.some(match => match.id === scene.id)) {
      matches.push({ ...scene, trends: [...scene.trends], evidenceIds: evidence.map(event => event.id) });
    }
  }

  for (const [index, event] of events.entries()) {
    if (isEvent(event, chase, "affirmed")) {
      const confirmed = item => isEvent(item, bite, "affirmed");
      const denied = item => isEvent(item, noBite, "negated");
      const { outcome, evidence } = adjacentOutcome(events, index, confirmed, denied);
      add(outcome === "confirmed" ? scenes.snakeBitten : outcome === "denied" ? scenes.snakeUnbitten : scenes.snakeOpen,
        event, ...evidence);
    }

    const bag = eventName(event, bagLost, "affirmed");
    if (bag) {
      const found = item => namesMatch(bag, eventName(item, bagFound, "affirmed"));
      const unfound = item => namesMatch(bag, eventName(item, bagUnfound, "negated"));
      const { outcome, evidence } = adjacentOutcome(events, index, found, unfound);
      add(outcome === "confirmed" ? scenes.bagFound : outcome === "denied" ? scenes.bagUnfound : scenes.bagOpen,
        event, ...evidence);
    }

    if (isEvent(event, childPlay, "affirmed")) add(scenes.childPlay, event);
    if (isEvent(event, childSick, "affirmed")) add(scenes.childSick, event);
    if (isEvent(event, waiting, "affirmed")) {
      const opened = (item, priorClosedDoor) => isEvent(item, doorOpened, "affirmed") ||
        Boolean(priorClosedDoor && isEvent(item, sameDoorOpened, "affirmed"));
      const closed = item => isEvent(item, doorClosed, "negated") || isEvent(item, doorClosed, "affirmed");
      const { outcome, evidence } = adjacentOutcome(events, index, opened, closed);
      if (outcome !== "unknown") add(outcome === "confirmed" ? scenes.pickupOpened : scenes.pickupClosed, event, ...evidence);
    }

    const draft = eventName(event, draftSaved, "affirmed");
    if (draft) {
      const submitted = item => namesMatch(draft, eventName(item, draftSubmitted, "affirmed"));
      const unsubmitted = item => namesMatch(draft, eventName(item, draftUnsubmitted, "negated"));
      const { outcome, evidence } = adjacentOutcome(events, index, submitted, unsubmitted);
      add(outcome === "confirmed" ? scenes.draftSubmitted : outcome === "denied" ? scenes.draftUnsubmitted : scenes.draftOpen,
        event, ...evidence);
    }

    if (isEvent(event, classMissed, "affirmed") || isEvent(event, classMissed, "negated")) add(scenes.classMissed, event);
    if (isEvent(event, ownRecovered, "affirmed") &&
        !matches.some(match => match.id === scenes.bagFound.id && match.evidenceIds.includes(event.id))) {
      add(scenes.ownRecovered, event);
    }
  }
  return matches.slice(0, 6);
}
