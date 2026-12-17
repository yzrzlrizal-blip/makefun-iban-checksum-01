// Bulk IBAN checksum validator.
//
// Reads the single case file in /input and answers one line per input line
// in /output: "<CC> VALID", "<CC> INVALID", or "XX INVALID" when the first
// two non-space characters are not both ASCII letters.
//
// A line is valid when, with spaces removed and letters upper-cased, it is
// 15..34 characters, matches /^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/, and the number
// formed by moving the first four characters to the end (letters counting
// as 10..35) is 1 mod 97.
//
// One pass over the input bytes, digits first because most bytes are
// digits. The body (from the fifth character on) accumulates into a running
// remainder as it streams by; the first four characters expand to exactly
// six decimal digits, so the rearranged value is body * 10^6 + head, and
// 10^6 mod 97 is 27. The remainder is reduced only once it grows large
// (staying exact in a double), so the per-digit work is a multiply, an add
// and a compare. Answers are written straight into a pre-sized buffer.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

let caseName = "";
for (const name of readdirSync(inputDir)) {
  if (name.endsWith(".in")) {
    caseName = name.slice(0, -3);
    break;
  }
}
const data = readFileSync(inputDir + "/" + caseName + ".in");

// Answers are at most 12 bytes and input lines average far longer than
// that, so the input size is a safe first allocation; it doubles if a case
// of mostly empty lines ever outgrows it.
let out = Buffer.allocUnsafe(data.length > 65536 ? data.length : 65536);
let outLen = 0;

// Per-line state, reset at every LF.
let count = 0; // non-space characters seen on this line
let first = 0; // first non-space byte, upper-cased
let second = 0; // second non-space byte, upper-cased
let head = 0; // first four characters expanded to six decimal digits
let bad = false; // pattern violated somewhere on this line
let rem = 0; // running remainder of the body digits

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  const d = b - 48;
  if (d >= 0 && d <= 9) {
    const pos = count++;
    if (pos >= 4) {
      rem = rem * 10 + d;
      if (rem >= 1000000000000) rem %= 97;
    } else if (pos >= 2) {
      head = head * 10 + d;
    } else {
      if (pos === 0) first = b;
      else second = b;
      bad = true; // country code must be letters
      head = head * 10 + d;
    }
    continue;
  }
  const folded = b | 32; // A-Z and a-z both land in 97..122, nothing else does
  if (folded >= 97 && folded <= 122) {
    const pos = count++;
    const v = folded - 87; // A/a = 10 .. Z/z = 35
    if (pos >= 4) {
      rem = rem * 100 + v;
      if (rem >= 1000000000000) rem %= 97;
    } else if (pos < 2) {
      if (pos === 0) first = folded - 32;
      else second = folded - 32;
      head = head * 100 + v;
    } else {
      bad = true; // check digits must be digits
      head = head * 100 + v;
    }
    continue;
  }
  if (b === 32) continue; // spaces are stripped
  if (b !== 10) {
    // Punctuation or a non-ASCII byte: still a character of the line, so
    // it counts for position and can be one of the first two.
    const pos = count++;
    if (pos === 0) first = b;
    else if (pos === 1) second = b;
    bad = true;
    continue;
  }
  // Line feed: emit this line's answer.
  if (outLen + 12 > out.length) {
    const bigger = Buffer.allocUnsafe(out.length * 2);
    out.copy(bigger, 0, 0, outLen);
    out = bigger;
  }
  const letters = first >= 65 && first <= 90 && second >= 65 && second <= 90;
  const valid =
    letters && !bad && count >= 15 && count <= 34 && (rem * 27 + head) % 97 === 1;
  out[outLen++] = letters ? first : 88; // X
  out[outLen++] = letters ? second : 88;
  out[outLen++] = 32;
  if (valid) {
    out[outLen++] = 86; // V
    out[outLen++] = 65; // A
    out[outLen++] = 76; // L
    out[outLen++] = 73; // I
    out[outLen++] = 68; // D
  } else {
    out[outLen++] = 73; // I
    out[outLen++] = 78; // N
    out[outLen++] = 86; // V
    out[outLen++] = 65; // A
    out[outLen++] = 76; // L
    out[outLen++] = 73; // I
    out[outLen++] = 68; // D
  }
  out[outLen++] = 10;
  count = 0;
  first = 0;
  second = 0;
  head = 0;
  bad = false;
  rem = 0;
}

writeFileSync(outputDir + "/" + caseName + ".out", out.subarray(0, outLen));
