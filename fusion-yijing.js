(() => {
  "use strict";

  // King Wen lookup, lower trigram by row and upper trigram by column.
  // Each trigram's lines are encoded bottom-up, with 1 for yang and 0 for yin.
  // Composition reference: https://iching.sourceforge.net/Documentation/design/design-one/index.html
  const trigrams = ["111", "110", "101", "100", "011", "010", "001", "000"];
  const kingWenNumbers = [
    // 乾 兑 离 震 巽 坎 艮 坤
    [ 1, 43, 14, 34,  9,  5, 26, 11], // 乾
    [10, 58, 38, 54, 61, 60, 41, 19], // 兑
    [13, 49, 30, 55, 37, 63, 22, 36], // 离
    [25, 17, 21, 51, 42,  3, 27, 24], // 震
    [44, 28, 50, 32, 57, 48, 18, 46], // 巽
    [ 6, 47, 64, 40, 59, 29,  4,  7], // 坎
    [33, 31, 56, 62, 53, 39, 52, 15], // 艮
    [12, 45, 35, 16, 20,  8, 23,  2]  // 坤
  ];

  // Traditional names in King Wen order; themes are original prompts for reflection.
  // Name reference: https://goldenlai.com/i-ching/64-hexagrams/
  const hexagrams = [
    ["乾为天", "主动开局"],
    ["坤为地", "承接与配合"],
    ["水雷屯", "为开头的阻力留余地"],
    ["山水蒙", "承认不懂，从一问开始"],
    ["水天需", "把等待变成准备"],
    ["天水讼", "厘清双方的分歧"],
    ["地水师", "整理分工和节奏"],
    ["水地比", "留意值得投入的协作"],
    ["风天小畜", "收集零碎的进展"],
    ["天泽履", "记得脚下的边界"],
    ["地天泰", "为交流腾出空间"],
    ["天地否", "识别卡住的沟通"],
    ["天火同人", "从共同目标谈起"],
    ["火天大有", "盘点手上的资源"],
    ["地山谦", "给别人的意见留位置"],
    ["雷地豫", "把热情分给具体行动"],
    ["泽雷随", "分清顺势与盲从"],
    ["山风蛊", "修补拖得太久的小问题"],
    ["地泽临", "走近现场再作判断"],
    ["风地观", "退一步看全局"],
    ["火雷噬嗑", "处理最具体的阻碍"],
    ["山火贲", "让表达更容易理解"],
    ["山地剥", "先保护最重要的部分"],
    ["地雷复", "从能复原的小处重来"],
    ["天雷无妄", "检查自己补上的假设"],
    ["山天大畜", "为下一步积累余力"],
    ["山雷颐", "留意日常的补给和休息"],
    ["泽风大过", "分担已经超出的负荷"],
    ["坎为水", "把难题拆到眼前一步"],
    ["离为火", "把模糊的地方照亮"],
    ["泽山咸", "观察彼此如何回应"],
    ["雷风恒", "找到可长期维持的节奏"],
    ["天山遁", "考虑何时暂时抽身"],
    ["雷天大壮", "让力气用在合适的地方"],
    ["火地晋", "说清已有进展"],
    ["地火明夷", "低调时也照顾好自己"],
    ["风火家人", "商量共同生活的规则"],
    ["火泽睽", "容纳不同的看法"],
    ["水山蹇", "辨认阻力，换个入口"],
    ["雷水解", "试着解开一个具体的结"],
    ["山泽损", "为重要事项减掉负担"],
    ["风雷益", "把力气加到有效之处"],
    ["泽天夬", "把需要表明的话说清楚"],
    ["天风姤", "遇到新机会时先观察"],
    ["泽地萃", "聚拢人手和信息"],
    ["地风升", "寻找能逐步累积的小进展"],
    ["泽水困", "找出受限时仍能选择的事"],
    ["水风井", "打理反复用得上的资源"],
    ["泽火革", "为旧办法设计一次小调整"],
    ["火风鼎", "重新组合已有的材料"],
    ["震为雷", "意外之后先稳住节奏"],
    ["艮为山", "给自己一个清楚的停点"],
    ["风山渐", "为变化留出适应的时间"],
    ["雷泽归妹", "弄清自己的位置和约定"],
    ["雷火丰", "繁忙时抓住优先事项"],
    ["火山旅", "在陌生处先找落脚点"],
    ["巽为风", "让小调整持续发生"],
    ["兑为泽", "留意让对话变轻松的事"],
    ["风水涣", "把散开的注意力收回来"],
    ["水泽节", "给时间和精力设边界"],
    ["风泽中孚", "让说法和行动互相印证"],
    ["雷山小过", "把注意力放回小细节"],
    ["水火既济", "收尾之后做一次检查"],
    ["火水未济", "为尚未完成的事补一环"]
  ];

  function trigramIndex(lines) {
    const pattern = lines.map(isYang => isYang ? "1" : "0").join("");
    return trigrams.indexOf(pattern);
  }

  function describeHexagram(lines) {
    const lower = trigramIndex(lines.slice(0, 3));
    const upper = trigramIndex(lines.slice(3));
    const number = kingWenNumbers[lower][upper];
    const [name, theme] = hexagrams[number - 1];
    return { number, name, theme };
  }

  // Coin totals 6, 7, 8 and 9 encode old yin, young yang, young yin and old yang.
  // Coin reference: https://uaya.org/learn/iching/foundations/introduction-to-iching/the-reading-process/the-coin-method/
  function fromLines(values) {
    if (!Array.isArray(values) || values.length !== 6) {
      throw new TypeError("请提供自下而上的六个爻值。");
    }

    const lines = Array.from(values, value => {
      if (![6, 7, 8, 9].includes(value)) throw new TypeError("爻值应为 6、7、8 或 9。");
      return { value, isYang: value % 2 === 1, moving: value === 6 || value === 9 };
    });
    const primary = describeHexagram(lines.map(line => line.isYang));
    const relating = lines.some(line => line.moving)
      ? describeHexagram(lines.map(line => line.moving ? !line.isYang : line.isYang))
      : null;
    return { lines, primary, relating };
  }

  function cast() {
    const coins = crypto.getRandomValues(new Uint8Array(18));
    const values = [];
    for (let offset = 0; offset < coins.length; offset += 3) {
      const heads = (coins[offset] & 1) + (coins[offset + 1] & 1) + (coins[offset + 2] & 1);
      values.push(6 + heads);
    }
    return fromLines(values);
  }

  globalThis.FusionYijing = Object.freeze({ cast, fromLines });
})();
