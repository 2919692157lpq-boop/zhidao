<div align="center">

<img src="docs/cover.svg" alt="智道 ZHIDAO，算法、证据与新中式交互" width="880">

# 智道 · 开放技术展台

**从一签、一卦、一场梦开始。** 一个把传统文化体验拆解成可检查算法、可复现测试和可落地设计的项目。

[**打开在线演示 ↗**](https://2919692157lpq-boop.github.io/zhidao/) · [架构与验证](docs/architecture.md) · [技术原理](docs/algorithms.md) · [开发 Skill](docs/skills.md) · [提示词工程](docs/prompt-engineering.md) · [艺术规范](docs/art-direction.md) · [English](README.en.md)

</div>

## 先玩一分钟

1. **日期日签**：反复选择同一天，看分数怎样复现。这是演示指数，不是个人运势。
2. **铜钱起卦**：投六次，看爻序怎样由下至上组成卦，以及哪条动爻改变了结果。
3. **梦境意象**：对比「包找回了」与「包没找回」。只差一个字，命中的条目和依据就不同。

演示免登录、在浏览器内运行，不请求大模型或上传输入。**这个仓库是独立演示和工程笔记，不是课堂版源码镜像。**

## 产品更新 · 2026-12-21

下表按功能对照课堂版与 GitHub 公开版。想了解团队如何编写开发规范、借鉴外部资料和设计回归测试，可以从[智道用过的 Skill](docs/skills.md)读起。

| 线上已发布 | GitHub 公开版 |
| --- | --- |
| 「我的」采用昼夜山水布局。登录后可预览、更换头像或恢复默认。解读记录、个人资料、智道典籍和解读偏好放在常用区。 | 见[小屏与昼夜设计](docs/art-direction.md#我的页面)，公开演示不读取个人资料或照片。 |
| 登录时可选密码或邮箱验证码。已绑定邮箱的用户可以通过「忘记密码」重设密码。 | 免登录，无账号、邮件或密码重置服务。 |
| 问事新增专业起名、奇门遁甲与玄空飞星，可查字音笔画、点选九宫、对照年月飞星。 | 保留三个浏览器演示，未收录这三项工具的代码或资料。 |
| 铜钱卦支持手工录入六爻，也可一键摇卦。八字详批可按章节阅读，展览页可看样卷。 | 可在[六爻测试](algorithms.test.mjs)中传入固定爻序核对变卦。公开版不生成个人报告。 |
| 首页每日运势移除收起按钮，保留「今日／明日」切换。 | 日期日签直接展示，仍可选择日期；不读取个人资料，也不模拟线上个性化运势。 |
| 日签、塔罗、铜钱卦、八字、解梦与灵犀合卦可制作「山水笺」海报；默认不把原问题、出生资料或私人解读正文放进分享图。 | 不包含线上海报模板；视觉设计原则见[艺术规范](docs/art-direction.md)。 |

本次同步产品说明和开发笔记。三个浏览器演示与离线检索实验的代码保持不变。

## 一条引用，怎么证明它来自本轮？

程序先用梦境的动作和结局检索相应条目，写作只读本轮证据，校验器再核对编号和引文。即使编号在库里真实存在，只要不是**本轮**的命中，就不展示该草稿。

```bash
node examples/run-reading-lab.mjs
```

五个合成案例，包含结局反转、无命中、错用其他轮次的编号、篡改引文；不花 API 额度。[看流程图和预期结果](docs/architecture.md)。架构与验证思路参考 [ZhiMing](https://github.com/stanGSA/ZhiMing)，未移植其源码。

## 技术地图

| 想了解什么 | 从哪里读 | 能亲手验证什么 |
| --- | --- | --- |
| 日期如何得到稳定日签 | [日期与日签](docs/algorithms.md#日期日签) · [实现](daily-basis.js) | 同一输入可复现；非法日期不会生成结果 |
| 三枚硬币如何组成六十四卦 | [铜钱与变爻](docs/algorithms.md#铜钱起卦) · [实现](fusion-yijing.js) | 六个爻从下往上；只翻动爻 |
| 梦境如何匹配到依据 | [意象与动作](docs/algorithms.md#梦境意象) · [实现](dream-demo.mjs) | 肯定、否定和未匹配不能混为一谈 |
| 随机数如何兼顾公平与复现 | [随机数实验](docs/algorithms.md#随机数实验) · [代码](examples/random-lab.mjs) | 对照拒绝采样和固定种子；区分用途 |
| 开发 Skill 怎样变成测试 | [开发规范与借鉴来源](docs/skills.md) · [检索测试](examples/reading-pipeline.test.mjs) | 换一个结局，检查引用编号是否随之改变 |
| 模型怎样引用依据而不是编典籍 | [提示词工程](docs/prompt-engineering.md) · [公开提示词](examples/dream-prompt.md) · [可运行校验](examples/reading-pipeline.mjs) | 用虚构案例验结构、引文和无命中分支 |
| 宣纸、墨绿、朱砂怎样变成界面 | [艺术与交互规范](docs/art-direction.md) · [样式](style.css) | 手机、夜览、键盘、减少动态效果 |

## 本地运行

需要 Node.js 20+ 跑测试；在线演示不需要安装。

```bash
git clone https://github.com/2919692157lpq-boop/zhidao.git
cd zhidao
node --test algorithms.test.mjs examples/*.test.mjs
python -m http.server 8000
```

打开 http://localhost:8000/ 。三个现有演示和独立教学实验有不同的运行边界，详见上表。欢迎 [开 Issue](https://github.com/2919692157lpq-boop/zhidao/issues/new) 提交一个能复现的例子，或参照 [贡献指引](CONTRIBUTING.md)。如果觉得有用，可以点 Star 收藏。

## 公开范围

MIT 许可覆盖仓库原创代码和文档；不包含课堂后端、API 密钥、用户记录、合作词库、典籍扫描件、掌纹模型或部署配置。提示词是可分享的教学版本，不等于线上完整提示词。传统术语和算法参考见源码及技术文档。不把民俗娱乐结果当成事实预测、医学判断或重大决策依据。
