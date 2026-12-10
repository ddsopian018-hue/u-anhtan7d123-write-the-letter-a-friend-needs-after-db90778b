import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey, friend,

I heard. You sent it on the wrong network, then sat refreshing the explorer like staring might bring it back. I know that drop in your stomach, and the shame after — not just losing money, but feeling stupid for rushing.

You're not stupid. You were excited and hurried, and crypto punishes hurry without mercy. I did the same at 1 a.m. once and told nobody for a week.

Keep one lesson: slow is cheap. Before any send, pause, check the network and address out loud, and test with a tiny amount first. Boring, yes. It saves you.

This was expensive tuition, not a verdict on you. You're still here, still learning. Call me before the next move — we'll check it together.

— Me
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
