# Zhidao · Open Engineering Demo

[Live demo](https://2919692157lpq-boop.github.io/zhidao/) · [中文 README](README.md)

Three browser-only experiences: deterministic date cards, three-coin I Ching casting, and evidence-aware matching on an original miniature dream corpus. No sign-in, user profile, remote endpoint, or model key is required.

## Project update · 2026-12-21

The classroom site now supports email code sign-in, password recovery through a previously linked email address, and avatar changes in a redesigned account area. It also offers Chinese name analysis, Qimen and Flying Stars charts, and manual six-line entry for the I Ching. These features remain on the classroom site. This update documents the work and leaves the three public demos and offline lab unchanged.

## Engineering notes

- [Architecture and verification (Chinese)](docs/architecture.md): one evidence contract, five reproducible synthetic cases, and clear separation between the browser demo and an offline writer stub. Run `node examples/run-reading-lab.mjs`. Inspired by [ZhiMing](https://github.com/stanGSA/ZhiMing); no upstream code or data is incorporated.
- [Algorithms (Chinese)](docs/algorithms.md): date rules, hexagram mapping, negation-aware retrieval, and a separately runnable randomness lab.
- [Development skills and sources (Chinese)](docs/skills.md) traces a project rule from a pair of fictional dream descriptions to executable checks. It distinguishes original workflows, design references, adapted data, and independent calculation checks.
- [Prompt engineering (Chinese)](docs/prompt-engineering.md): evidence contracts, abstaining from citations when retrieval misses, and executable validation examples using fictional inputs.
- [Art direction (Chinese)](docs/art-direction.md): paper-and-ink color tokens, responsive rhythm, and reduced-motion behavior.

Run the reproducible tests with Node.js 20+:

```bash
node --test algorithms.test.mjs examples/*.test.mjs
```

This is not the classroom service. It contains no private runtime configuration, licensed partner corpus, account records, or user inputs. Interpretations are for cultural exploration and entertainment, not factual predictions.
