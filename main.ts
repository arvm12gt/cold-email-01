import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Formula: [Name], [trigger]: [peer] got [x%] [improvement] in [time] via [method]. Want the breakdown?",
  "Example: Maya, your Austin clinic launch: Northside Dental got 31% fewer no-shows in 6 weeks via text reminders. Want the breakdown?",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
