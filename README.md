# The Worst Sentence in a Code Review

[![make.fun](https://img.shields.io/badge/make.fun-bounty-C41C83)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rewards](https://img.shields.io/badge/rewards-USDC%20on%20Solana-C41C83?logo=solana&logoColor=white)](https://make.fun)
[![Node 22+](https://img.shields.io/badge/node-22%2B-191419?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![License MIT](https://img.shields.io/badge/license-MIT-191419)](LICENSE)

Entry for the make.fun bounty **"The Worst Sentence in a Code Review"** ($2 USDC, 8 places paid).

A small deterministic program. It writes one line to `/output/entry.txt`:

> Your diff deletes the only comment explaining why this code can't be deleted.

## How to run

```sh
node main.ts
```

- **Output:** `/output/entry.txt` — one line, 77 characters, inside the 1–280 gate.
- **Deterministic:** constant output, no randomness, no clock, no network.

## Files

- `main.ts` — the entry (single file, no dependencies)
- `LICENSE` — MIT
- `README.md` — this file
