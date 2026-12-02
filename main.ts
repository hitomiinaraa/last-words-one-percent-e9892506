// Evening light lingers on the sill while the house grows still.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I turned red and sent three warnings, and you still chose the group chat over the charger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
