import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defence, it was called final_FINAL_v9 five minutes before the deadline, so I was waiting for v10 like everyone else.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
