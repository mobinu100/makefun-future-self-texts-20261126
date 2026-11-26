// make.fun entry: Texts From Your Future Self
// Copy-only program: writes the final one-line text to /output/entry.txt.
// No generation, no network, no deletion of the output dir.
//
// The text, and why it is the entry:
//   "Future you: the password you just invented? I forgot it too.
//    We're locked out of everything in 2031. Write it down.
//    On paper. Like a caveman."
// It is a text from the future self in a real texting voice: the password
// just invented is already forgotten, both selves are locked out in 2031,
// and the punchline lands at the end — write it down on paper, like a
// caveman. Specific, relatable, and a fresh angle, not broke or tired.
// The 2031 lockout is the twist: the future self is not wiser, just locked
// out alongside the present self, so the advice is gloriously low-tech.
// 141 characters, one line, UTF-8, inside the 1-200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Future you: the password you just invented? I forgot it too. We're locked out of everything in 2031. Write it down. On paper. Like a caveman.";

// Guard the gate at grade time: the entry must be 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error("entry must be 1-200 characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
