// Best One Line of Python — entry writer (make.fun program/v1, Node >= 22.18).
//
// This program writes ONE line of Python to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The Python line itself is the ENTRY constant below;
// this file is TypeScript that writes text, the text is Python. Do not
// confuse the two languages.
//
// ============================================================================
// CANDIDATE POOL — 27 one-liners (28 numbers; C09 superseded by C09b,
// not in pool), every character count measured by script (python3 len()),
// every line actually run under python3 3.12.3. Full code for every
// candidate is in candidates.txt (R4 audit file; R2 kept only C01–C03
// code in this header). R4 corrections: C12/C12b measured 104 chars, not
// the 128 R2 recorded without keeping code; C14 fails with AttributeError,
// not LookupError. Tournament outcome unaffected.
// ============================================================================
//  C01  walrus quine                    33  exec(s:='print("exec(s:=%r)"%s)')
//       runs, exit 0; output byte-identical to source (true quine).
//  C02  classic quine                   31  s='s=%r;print(s%%s)';print(s%s)
//       runs, exit 0; output byte-identical to source (true quine).
//  C03  FizzBuzz                        79  print('\n'.join('Fizz'*(i%3==0)
//       +'Buzz'*(i%5==0)or str(i)for i in range(1,101)))
//       runs, exit 0; full 1..100 FizzBuzz, 413 chars of output. CHAMPION.
//  C04  primes to 100                   74  runs, exit 0; [2, 3, 5, ..., 97].
//  C05  pi via Leibniz                  51  runs, exit 0; 3.1415826535897935
//       (100k terms, only ~4 correct digits).
//  C06  e via factorial series          63  runs, exit 0; 2.718281828459045
//       (exact to float precision).
//  C07  Binet Fibonacci                 56  runs, exit 0; [0, 1, 1, 2, ..., 377].
//  C08  digit sum of 2**1000           39  runs, exit 0; 1366.
//  C09  Collatz, 30 steps (27)          61  runs, exit 0; ends mid-flight at
//       350 — superseded by C09b, not eligible as champion.
//  C09b Collatz, 111 steps (27)         62  runs, exit 0; ends [4, 2, 1].
//  C10  0.1+0.2 gotcha                  14  runs, exit 0; 0.30000000000000004.
//  C11  import this                     11  runs, exit 0; prints the Zen.
//  C12  heart plot, y 5..-5            104  runs, exit 0; first row blank.
//       (R4: R2 recorded 128 but kept no code; reconstructed in the same
//       family, measured 104 — see candidates.txt.)
//  C12b heart plot, y 4..-5            104  runs, exit 0; last two rows blank.
//       (R4: as C12, 128 not reproducible; measured 104.)
//  C13  Euler 1 (sum mult. 3/5 <1000)   53  runs, exit 0; 233168.
//  C14  ROT13 via str.decode            45  FAILS: AttributeError, exit 1 —
//       str has no decode method in Python 3 (R2 recorded LookupError —
//       corrected R4). Eliminated at criterion 4.
//  C14b ROT13 via codecs                57  runs, exit 0; 'Hello World'.
//  C15  reverse each word (stdin)       68  runs, exit 0; 'olleh dlrow nohtyp'.
//  C16  longest word (stdin)            55  runs, exit 0; 'bbbb'.
//  C17  sort numbers (stdin)            40  runs, exit 0; '1 2 5 9'.
//  C18  multiplication table            78  runs, exit 0; 10x10 grid.
//  C19  Pythagorean triples             91  runs, exit 0; 10 triples.
//  C20  100th prime                     79  runs, exit 0; 541.
//  C21  random password                 101  runs, exit 0; nondeterministic output.
//  C22  one-line calculator             20  runs, exit 0; 2+3*4 -> 14.
//  C23  palindromes < 100               53  runs, exit 0; [0..9, 11, ..., 99].
//  C24  anagram check                   41  runs, exit 0; True.
//  C25  printable ASCII                 44  runs, exit 0; ' !"#$%...'.
// ============================================================================
// PAIRWISE ELIMINATION — judge criteria in order 1 -> 5. First criterion
// where two lines differ decides, unless a later one differs by much more.
// ============================================================================
// Round A — criterion 4 (runs as written): C14 out (AttributeError, exit 1).
//   All 26 others run with exit 0 and output matching their claim.
// Round B — criterion 1 (surprising AND useful; loses to any line that is
//   both): out — C10 (surprise only, does no work), C11 (amusement only,
//   borrowed text), C12/C12b (amusement only, plus sloppy blank rows),
//   C24 (trivial True check), C25 (trivial listing), C23 (standard
//   comprehension), C13 (straightforward sum), C22/C17/C15/C16 (useful but
//   the obvious idiom), C21 (useful but obvious, and nondeterministic).
//   Survivors: C01, C02, C03, C04, C05, C06, C07, C08, C09b, C14b, C18,
//   C19, C20.
// Round C — criterion 2 (first-read surprise; real idea, not a stunt):
//   C01/C02 out — a quine is the canonical stunt: surprising, but it does
//   no job. C04/C20 out — the textbook prime sieve is the obvious approach
//   for primes. C18 out — nested-loop table is the obvious approach.
//   C19 out — brute-force triple loop is the obvious approach. C14b out —
//   the trick is just knowing a codec name. C08 out — the big-int insight
//   is real, but the trick is a single call, weaker than the survivors.
//   Survivors: C03, C05, C06, C07, C09b.
// Round D — criterion 3 (useful/clever beyond novelty): C05 out — Leibniz
//   converges slowly, 100k terms for ~4 correct digits; C06 (e, exact to
//   float precision) beats it on criterion 4 too. C07 out — Binet's closed
//   form is elegant, but the output is a demo list. C09b out — Collatz is
//   a famous problem, but the output is a raw 111-number list a reader
//   cannot check at a glance. C03 stays: it solves a real, named, complete
//   job (the interview problem, 1..100) with output checkable line by line.
// Final — C03 vs C06: both surprise and do real work. C03 wins on
//   criterion 2 (bool-multiplied strings + `or` fallback is the less
//   obvious idea on first read) and on criteria 1/3 (a complete, checkable
//   deliverable beats a constant demo). Criterion 5: 79 chars, every
//   character earns its place, legible to a Python reader.
// ============================================================================
// CHAMPION — C03, 79 chars (script-measured), Python 3.12.3, exit 0:
//   print('\n'.join('Fizz'*(i%3==0)+'Buzz'*(i%5==0)or str(i)for i in range(1,101)))
// Why it wins: 'Fizz'*(i%3==0) turns a boolean into a 0/1 repeat count, so
// one expression does the test, the concatenation AND the fallback
// (empty string is falsy, so `or str(i)` prints the number). No ifs, no
// elifs, no modulo chains — the whole interview problem in one expression.
// ============================================================================

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line of Python. 79 characters, single line, no trailing newline.
const ENTRY =
  "print('\\n'.join('Fizz'*(i%3==0)+'Buzz'*(i%5==0)or str(i)for i in range(1,101)))";

// Gate self-check: UTF-8 text, 1-500 characters, not only whitespace, one line.
function gate(entry: string): void {
  if (entry.length < 1 || entry.length > 500) {
    throw new Error(`entry must be 1-500 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Champion line is pure ASCII: byte length must equal char length.
  if (new TextEncoder().encode(entry).length !== entry.length) {
    throw new Error("entry must be pure ASCII");
  }
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
