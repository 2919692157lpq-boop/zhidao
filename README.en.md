# Zhidao · Open Engineering Demo

[Live demo](https://2919692157lpq-boop.github.io/zhidao/) · [中文 README](README.md)

Three browser-only experiences: deterministic date cards, three-coin I Ching casting, and evidence-aware matching on an original miniature dream corpus. No sign-in, user profile, remote endpoint, or model key is required.

- [Architecture and verification (Chinese)](docs/architecture.md): one evidence contract, five reproducible synthetic cases, and clear separation between the browser demo and an offline writer stub. Run `node examples/run-reading-lab.mjs`. Inspired by [ZhiMing](https://github.com/stanGSA/ZhiMing); no upstream code or data is incorporated.
- [Algorithms (Chinese)](docs/algorithms.md): date rules, hexagram mapping, negation-aware retrieval, and a separately runnable randomness lab.
- [Prompt engineering (Chinese)](docs/prompt-engineering.md): evidence contracts, abstaining from citations when retrieval misses, and executable validation examples using fictional inputs.
- [Art direction (Chinese)](docs/art-direction.md): paper-and-ink color tokens, responsive rhythm, and reduced-motion behavior.

Run the reproducible tests with Node.js 20+:

```bash
node --test algorithms.test.mjs examples/*.test.mjs
```

This is not the classroom service. It contains no private runtime configuration, licensed partner corpus, account records, or user inputs. Interpretations are for cultural exploration and entertainment, not factual predictions.
