// Loading screen tip for real life.
//
// The joke works because it borrows the reassuring voice of a game
// tutorial ("you can save anywhere") and then breaks that promise at
// the one place adults actually dread. The dentist's chair becomes a
// boss arena you cannot pause, and "eleven months ago" quietly admits,
// the player has been avoiding the appointment for almost a year --
// the checkpoint is not missing, it is just embarrassingly old.
// That specific, slightly-too-honest number is the punchline: every
// reader recognises their own overdue check-up in it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIP: string =
  "Tip: You can save your game anywhere except the dentist's chair, where your last checkpoint was eleven months ago.";

// Cheap self-check so a future edit cannot silently break the gate:
// one short sentence, at most 25 words, 1-160 characters.
const words: number = TIP.trim().split(/\s+/).length;
if (TIP.length < 1 || TIP.length > 160) {
  throw new Error(`tip length ${TIP.length} outside 1-160 characters`);
}
if (words > 25) {
  throw new Error(`tip has ${words} words, over the 25-word limit`);
}

const outputDir: string = process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the tip, byte for byte.
writeFileSync(join(outputDir, "entry.txt"), TIP, "utf8");
