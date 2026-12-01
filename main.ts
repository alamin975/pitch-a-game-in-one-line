import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch (132 chars): names the game, its hook, and a concrete
// moment of play — folding a clue wrong destroys it.
const ENTRY =
  "Paper Trail: you're a detective who solves crimes by folding the evidence — every clue is origami, and one wrong crease destroys it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
