// One Line Only: Your Cat's Honest Review of You
// Writes exactly one line — the honest review a cat would give its human —
// to /output/entry.txt.
//
// Candidate lines drafted (only the chosen one is written to the file):
//   1. "Warm laptop, on-time meals, five-star lap — but he closed the
//      bathroom door on me, so tonight I sleep on his face." (114 chars)
//   2. "I gave him five stars for the heated laptop, then docked one
//      because he keeps closing the bathroom door on me." (110 chars)
//   3. "Great lap, warm laptop, on-time meals — but he shut the door
//      mid-zoomies, so I am sleeping on his face tonight." (111 chars)
// Chosen: #1 — the setup praises the human like a five-star review, the
// twist is petty revenge, and the closed bathroom door is the concrete
// feline grievance. Revised from "excellent lap" to "five-star lap" to
// lean harder into the review voice.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Warm laptop, on-time meals, five-star lap — but he closed the bathroom door on me, so tonight I sleep on his face.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
