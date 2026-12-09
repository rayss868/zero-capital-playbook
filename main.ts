import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX_CHARS = 1000;
const OUTPUT_NAME = "entry.txt";

function resolveOutputDir() {
  return process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
}

function readLine(filePath) {
  if (!existsSync(filePath)) {
    throw new Error(`missing source file: ${filePath}`);
  }
  if (!statSync(filePath).isFile()) {
    throw new Error(`not a regular file: ${filePath}`);
  }
  const raw = readFileSync(filePath, "utf8");
  const line = raw.replace(/\r?\n$/, "");
  if (line.includes("\u0000")) {
    throw new Error(
      "entry contains NUL bytes; it must be plain UTF-8 text for the gate",
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry is blank (whitespace only); the gate requires 1 to 1000 characters of text");
  }
  return line;
}

function validateLine(line) {
  if (line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, over the gate cap of ${GATE_MAX_CHARS}`,
    );
  }
  return true;
}

function emitLine(line, outDir) {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_NAME);
  writeFileSync(outPath, `${line}\n`, "utf8");
  return outPath;
}

const here = dirname(fileURLToPath(import.meta.url));
const line = readLine(join(here, OUTPUT_NAME));
validateLine(line);
const outPath = emitLine(line, resolveOutputDir());
console.log(`wrote ${Buffer.byteLength(line, "utf8")} bytes to ${outPath}`);
