(() => {
  const dayMs = 86_400_000;
  const calendarOffset = 8 * 60 * 60 * 1000;
  const dateDistance = 7;
  const metricTitles = { career: '事业', wealth: '财运', love: '姻缘', energy: '活力' };
  const ruleVersion = 'v2';
  // Preserve previously displayed days and the existing cache key for raw model scores.
  const higherDailyScoresFrom = '2026-12-12';
  // Color and activity choices are house interpretations of calendrical symbols.
  const stemThemes = {
    甲: ['木', '苔绿', '#587466'], 乙: ['木', '青竹', '#819369'],
    丙: ['火', '朱柿', '#AD604A'], 丁: ['火', '烟珊瑚', '#B87E6B'],
    戊: ['土', '麦穗金', '#AE884E'], 己: ['土', '茶褐', '#76584A'],
    庚: ['金', '暖银灰', '#A3A9A6'], 辛: ['金', '瓷白', '#EEE9DF'],
    壬: ['水', '墨蓝', '#394E64'], 癸: ['水', '雾蓝', '#76939E'],
  };
  const branchThemes = {
    子: ['水', 'energy', '倾听与留白', '留出安静独处时间', '把每段时间排满'],
    丑: ['土', 'wealth', '盘点手边资源', '核对清单和预算', '临时加码承诺'],
    寅: ['木', 'career', '启动一个新步骤', '试做一小步', '同时开启太多任务'],
    卯: ['木', 'love', '沟通和澄清', '交流彼此的期待', '替别人做决定'],
    辰: ['土', 'career', '把松散想法归拢', '归纳想法并定优先级', '跳过收尾就开新题'],
    巳: ['火', 'career', '展示与表达', '分享已准备好的内容', '为了快而省略确认'],
    午: ['火', 'energy', '动静相间', '给活动留休息间隔', '连续安排密集事务'],
    未: ['土', 'love', '把照顾落到细处', '商量一件日常分工', '默默包办所有事'],
    申: ['金', 'career', '校对和分辨', '复核细节并记录疑点', '凭第一印象下结论'],
    酉: ['金', 'wealth', '取舍和收束', '整理已有物品和订阅', '因为优惠囤积闲置品'],
    戌: ['土', 'love', '约定与边界', '讨论各自能承担的事', '把默契当作同意'],
    亥: ['水', 'energy', '复盘和恢复节奏', '记录所学后早点收工', '带着疲惫勉强赶工'],
  };
  const elementThemes = {
    木: ['东', 3, '松针灰', '#A1AC9D'],
    火: ['南', 2, '淡陶粉', '#D9B3A3'],
    土: ['西南', 5, '燕麦白', '#DED2BD'],
    金: ['西', 4, '素亚麻', '#D8D2C5'],
    水: ['北', 1, '青石灰', '#AAB8BF'],
  };
  const generating = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
  const controlling = { 木: '土', 火: '金', 土: '水', 金: '木', 水: '火' };
  const foods = [
    '番茄鸡蛋面', '香菇青菜包', '烤红薯', '凉拌黄瓜', '葱油拌面', '南瓜小米粥',
    '胡萝卜焖饭', '紫菜豆腐汤', '香菇蒸蛋', '香煎土豆饼', '清炒荷兰豆', '黑芝麻饭团',
    '桂花糯米藕', '莴笋炒木耳', '玉米饼', '菌菇砂锅饭', '山药蒸南瓜',
  ];
  const drinks = [
    '温豆浆', '茉莉花茶', '一杯温水', '无糖麦茶', '桂花乌龙', '青柠苏打水',
    '烘焙玄米茶', '温牛奶', '淡柚子水', '烤苹果茶', '黑豆浆', '淡绿茶',
    '陈皮热饮', '乌梅饮', '无糖可可', '桂圆红枣饮', '无糖玉米汁',
  ];
  const actions = [
    '天气合适时，出门晒晒太阳', '到通风的地方透透气', '傍晚在熟悉的路上走五分钟',
    '午饭后，抬头看看窗外', '选一首喜欢的歌，从头听到尾', '给想起的朋友发句问候',
    '清出桌上一小块空位', '记下一件今天做顺了的小事', '写下明早先做的一件事',
    '路过树边，看看叶子有没有变化', '吃饭时，把手机先放到一旁', '翻两页搁了很久的书',
    '拍下一处平时没留意的街景', '给三份常用文件加上好找的名字',
    '挑一件拖着没做的小事，先做两分钟', '看看家里的绿植有没有长新叶', '等水开时，安静坐一会儿',
  ];

  function today(timestamp = Date.now()) {
    return new Date(timestamp + calendarOffset).toISOString().slice(0, 10);
  }

  function isDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/u.test(value) ||
        value < '1900-01-01' || value > '2199-12-31') return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  }

  function addDays(date, count) {
    if (!isDate(date) || !Number.isInteger(count) || Math.abs(count) > 3660) return '';
    const next = new Date(Date.parse(`${date}T00:00:00Z`) + count * dayMs).toISOString().slice(0, 10);
    return isDate(next) ? next : '';
  }

  function dateWindow(timestamp = Date.now()) {
    const current = today(timestamp);
    return { today: current, min: addDays(current, -dateDistance), max: addDays(current, dateDistance) };
  }

  function dateAllowed(date, timestamp) {
    const { min, max } = dateWindow(timestamp);
    return isDate(date) && date >= min && date <= max;
  }

  function recommendations(date) {
    if (!isDate(date)) return null;
    const day = Math.floor(Date.parse(date) / dayMs);
    const pick = (items, stride, offset) => {
      const index = (day * stride + offset) % items.length;
      return items[(index + items.length) % items.length];
    };
    return { food: pick(foods, 1, 0), drink: pick(drinks, 5, 3), action: pick(actions, 7, 8) };
  }

  function isBirthDate(value, current = today()) {
    return isDate(value) && value <= current;
  }

  function describeElements(day, season) {
    if (day === season) return '日干与节气月支同气';
    if (generating[season] === day) return '节气月支生助日干';
    if (generating[day] === season) return '日干生助节气月支';
    if (controlling[season] === day) return '节气月支制约日干';
    return '日干制约节气月支';
  }

  function build(date, birthDate = '', solar = globalThis.Solar) {
    if (!isDate(date)) return null;
    const mode = isBirthDate(birthDate) ? 'profile' : 'generic';
    // The 6tail calendar is loaded before this script and bundled by the Worker.
    const lunar = solar?.fromYmd(...date.split('-').map(Number)).getLunar();
    const lunarDayPillar = lunar?.getDayInGanZhi() || '';
    const lunarMonthPillar = lunar?.getMonthInGanZhiExact() || '';
    const solarTerm = lunar?.getJieQi() || lunar?.getPrevJieQi()?.getName() || '';
    const [lunarDayElement, color, hex] = stemThemes[lunarDayPillar[0]] || ['土', '茶褐', '#76584A'];
    const [dayBranchElement, focus, topic, fit, avoid] = branchThemes[lunarDayPillar[1]] ||
      ['土', '', '安排日常节奏', '确认已定的安排', '一次安排过多事项'];
    const seasonElement = branchThemes[lunarMonthPillar[1]]?.[0] || dayBranchElement;
    const [direction, number] = elementThemes[lunarDayElement];
    const [, , accentColor, accentHex] = elementThemes[seasonElement];
    // Give the reference scores a calendrical baseline; moving one highlight alone kept the total fixed.
    const dayIndex = Math.floor(Date.parse(date) / dayMs);
    const stemIndex = Object.keys(stemThemes).indexOf(lunarDayPillar[0]);
    const higherScores = date >= higherDailyScoresFrom;
    // The no-calendar cycle starts one phase later at the cutover to keep adjacent totals distinct.
    const fallbackIndex = dayIndex + Number(higherScores);
    const phase = stemIndex >= 0 ? stemIndex % 5 : ((fallbackIndex % 5) + 5) % 5;
    const baseline = [49, 63, 54, 70, 58][phase] + (higherScores ? 8 : 0);
    const metrics = Object.entries(metricTitles).map(([id, label]) => ({
      id, label, score: baseline + (id === focus ? 10 : 0),
    }));
    const total = Math.round(metrics.reduce((sum, { score }) => sum + score, 0) / metrics.length);
    return {
      date, mode, ruleVersion, total, metrics,
      lucky: { color, hex, number, direction },
      pair: { main: { color, hex }, accent: { color: accentColor, hex: accentHex } },
      fit, avoid,
      calendar: {
        weekday: new Date(`${date}T00:00:00Z`).getUTCDay(), lunarDayPillar, lunarMonthPillar, solarTerm,
        lunarDayElement, dayBranchElement, seasonElement, elementRelation: describeElements(lunarDayElement, seasonElement),
        branchTheme: { topic, focus: metricTitles[focus] ?? '' },
      },
    };
  }

  // Calibrate entertainment scores to the calendar band while preserving the model's relative signals.
  function calibrate(total, raw) {
    const mean = raw.reduce((sum, value) => sum + value, 0) / raw.length;
    const target = total + (mean >= 65 ? 1 : mean < 45 ? -1 : 0);
    const peak = Math.max(1, ...raw.map(value => Math.abs(value - mean)));
    const scale = Math.min(1, Math.min(target, 100 - target) / peak);
    const exact = raw.map(value => Math.min(100, Math.max(0, target + (value - mean) * scale)));
    const scores = exact.map(Math.floor);
    const order = scores.map((_, i) => i).sort((a, b) => (exact[b] - scores[b]) - (exact[a] - scores[a]));
    const missing = target * raw.length - scores.reduce((sum, value) => sum + value, 0);
    for (const i of order.slice(0, missing)) scores[i] += 1;
    return scores;
  }
  globalThis.MirrorDailyBasis = Object.freeze({ today, addDays, isDate, isBirthDate, dateWindow, dateAllowed,
    recommendations, build, calibrate, ruleVersion });
})();
