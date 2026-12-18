# 架构与验证：程序给依据，写作不改事实

[返回首页](../README.md) · [算法](algorithms.md) · [提示词工程](prompt-engineering.md) · [视觉规范](art-direction.md)

这张图描述**公开仓库**，不是课堂版后端。左侧是已经上线的浏览器演示，右侧是随仓库附带的离线验证实验。两条路径复用同一份梦境检索代码。

```mermaid
flowchart LR
  A["浏览器：日期／铜钱／梦境"] --> B["日签规则或本卦与变卦"]
  A --> C["检索：意象、动作、肯否和结局"]
  B --> D["公开演示：直接呈现计算结果"]
  C --> D
  E["命令行：合成梦境"] --> C
  C --> F["本轮证据包：编号、片段"]
  F --> G["离线写作桩：按契约生成 JSON"]
  F --> H["校验器：本轮编号与逐字引文"]
  G --> H
  H --> I["通过／无命中／拒绝展示草稿"]
```

## 五个例子直接跑

```bash
node examples/run-reading-lab.mjs
node --test algorithms.test.mjs examples/*.test.mjs
```

| 输入或变化 | 预期结果 |
| --- | --- |
| 包丢了，后来找到了 | `grounded`，使用 `bag-lost-found` |
| 包丢了，最后没找到 | `grounded`，使用 `bag-lost-not-found` |
| 天空出现六个太阳 | `no_match`，可作象征联想，不引用 |
| 把另一轮确实存在的编号塞进来 | `rejected / unknown_evidence` |
| 编号正确、引文被换掉 | `rejected / quote_mismatch` |

实现入口：[检索](../dream-demo.mjs)、[证据流程](../examples/reading-pipeline.mjs)、[输出校验](../examples/evidence-contract.mjs)、[回归测试](../examples/reading-pipeline.test.mjs)。仓库内的证据来自原创合成条目，不是古籍引文。日志只用这些固定案例；不需要模型密钥，也不联网。

## 取舍与来源

结构和校验思路参考 [stanGSA/ZhiMing](https://github.com/stanGSA/ZhiMing)：用架构图讲清运行边界，把计算或检索结果与自由生成分开，按本轮结果核对引用。这里只借鉴思想与呈现，未引入其 AGPL 代码、数据、提示词或图片。智道本例不实现多 Agent、MCP 或线上服务，也不评测模型质量。校验通过代表引用可追到本轮样例，不代表解读正确、引文能支撑每个观点，或可以预测现实。
