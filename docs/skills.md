# 智道的开发 Skill 与借鉴来源

[返回首页](../README.md) · [架构与验证](architecture.md) · [提示词工程](prompt-engineering.md) · [艺术规范](art-direction.md)

在智道，Skill 记录开发时要遵守的规则、容易出错的地方和验收方法。把一条规则写清楚后，还需要用代码实现，并用能复现的输入验证。本页公开工作方法和参考来源，运行演示无需安装任何 Skill。

## 从一句话到一条测试

假设用户写下「梦见包丢了，后来找到了」。如果把后半句换成「最后没找到」，引用也必须跟着变。只检索到「包」还不够。

| 环节 | 这一步做什么 | 在仓库里检查 |
| --- | --- | --- |
| 开发 Skill | 要求用相反结局做对照，核对引用来自本轮 | [正反例测试](../examples/reading-pipeline.test.mjs) |
| 检索 | 识别动作、否定和结局，返回对应条目 | [检索入口](../dream-demo.mjs) |
| 上下文 | 只给写作程序本轮允许使用的编号和片段 | [证据传递](../examples/reading-pipeline.mjs) |
| 提示词 | 约定如何写、哪些内容可引用、找不到时如何处理 | [教学用示例](../examples/dream-prompt.md) |
| 结果校验 | 检查编号和引文，拒绝上一轮的编号或被改写的引文 | [校验器](../examples/evidence-contract.mjs) |

在仓库根目录运行以下命令即可复现。写作步骤用本地程序模拟，全程使用虚构输入。

```sh
node examples/run-reading-lab.mjs
node --test examples/reading-pipeline.test.mjs
```

前两例分别命中 `bag-lost-found` 和 `bag-lost-not-found`。第三例没有命中，引用为空。最后两例故意换掉编号或引文，程序应拒绝展示相应草稿。这些检查能确认引用的来源，无法证明解读或预测正确。

## 项目自编的 Skill

| 名称 | 使用场景 | 具体约束 |
| --- | --- | --- |
| `heart-mirror` | 智道网站开发与验收，沿用项目早期名称 | 先计算再解读。铜钱卦追问沿用第一次的卦，塔罗追问保留原牌序和正逆位。资料缺失时避免补造。另用小屏、夜览和失败场景检查交互。 |
| `astra-video-director` | 智道品牌短片制作 | 拆分镜头，安排画面、字幕和声音的时间，再分别检查横屏、竖屏的可读性。 |

课堂版的追问涉及会话状态。公开演示只演示单次起卦，可在[算法测试](../algorithms.test.mjs)中用固定六爻检查本卦与变卦。

## 开发和交付中用过的工具

| 工作 | 用到的 Skill | 用途 |
| --- | --- | --- |
| 原型与验证 | `sites:sites`、`computer-use` | 早期站点原型、版本检查和浏览器实测 |
| 视觉与交互 | `imagegen`、`visualize` | 山水插画、布局与交互预览 |
| 性能分析 | `performance-optimization` | 分开计时掌纹组件下载、初始化、识别与绘线 |
| 文档与演示 | `documents`、`pdf`、`presentations` | 文档整理、页码与导出检查、课堂演示 |
| 经验整理 | `skill-creator` | 把重复的制作和检查步骤写成可复用流程 |

## 哪些方法来自外部

- **移动设计**参考 [Apple Design Skill](https://github.com/dickwu/apple-design-skill) 和 [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/layout) 的信息层级、留白与交互反馈。
- **视觉与可用性**参考 [Taste Skill](https://github.com/Leonxlnx/taste-skill)、[Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) 与 [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines)，用于检查视觉重点、键盘焦点、错误提示和减弱动效。
- **梦境检索**借鉴 [zhougong-dream](https://github.com/chuiziyao/zhougong-dream) 的现代情境分类、[命数天问](https://github.com/tf1993614/Know-your-fate) 的先检索后生成流程和 [ReliaAstra](https://github.com/ReliaAstra/Frontend) 的按需追问方法。上面的五个例子使用项目自编的合成条目。

还要区分两种使用方式。课堂版塔罗曾从 [claude-tarot](https://github.com/alrex5401/claude-tarot) 的牌义数据改编关键词和象征描述。项目还使用 [Mingyu](https://github.com/Brhiza/mingyu) 和 [Metaphysics Engine](https://github.com/qilaidev/metaphysics-engine) 对照固定样本的历法边界与卦象计算。对照只能说明所测样本的计算差异或一致性。

以上链接供追溯来源。此次文档更新没有引入第三方 Skill、牌义库、模型服务或新的运行依赖。
