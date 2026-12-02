// One Pound, One Perfect Banana Cake — make.fun entry (Node 22, stdlib only).
// Writes one complete classic banana cake recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// No trailing newline: the judge reads exactly the bytes written.
// Gate: the file must be UTF-8, 1-1,000 Unicode code points, not only
// whitespace, and both grader runs must write the same bytes — so the
// recipe is a fixed string, never random, never generated at runtime.
// Output is left world-readable (mode 0644): the grader collects the
// outputs as another user than the one the program runs as.
//
// The recipe: "Golden Hour Banana Cake", built on one pound each of
// flour, butter, sugar, eggs and very ripe bananas (every amount also
// in grams), with mixing and baking steps, times and temperatures, two
// variations (brown-butter walnut, chocolate swirl) and three numbered
// fail-proof tips (moist crumb, even rise, banana flavour that comes
// through). 998 characters.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'Golden Hour Banana Cake — one pound of everything.',
  '',
  '1 lb (454 g) plain flour, 1 lb (454 g) soft butter, 1 lb (454 g) caster sugar, 1 lb (454 g) eggs (about 9), 1 lb (454 g) very ripe bananas, mashed (about 4), plus 1 tsp baking powder, 1 tsp soda, 1 tsp vanilla, salt.',
  '',
  'Heat oven to 170°C (325°F). Butter and line a 23 cm tin. Beat butter and sugar 4 min until pale and fluffy. Beat in eggs one by one, then vanilla and bananas. Fold in flour, powder, soda, salt in two goes — stop once no flour shows. Bake 60–70 min until a skewer comes out clean and the top springs back. Cool 15 min in the tin, then on a rack.',
  '',
  'Variations: (1) Brown-butter walnut — brown the butter, cool, add 100 g toasted walnuts. (2) Chocolate swirl — marble in 100 g melted dark chocolate.',
  '',
  'Tips: 1. Moist crumb — use black-spotted bananas; underripe fruit dries the cake. 2. Even rise — weigh, don\'t scoop, and don\'t open the oven before 50 min. 3. Banana flavour — mash with a fork, never blend; lumps keep flavour loud.',
].join('\n');

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
// The grader's /output may belong to another user: chmod on it would
// throw EPERM, so only attempt it when we own the directory.
try { chmodSync(OUTPUT_DIR, 0o755); } catch { /* not ours to chmod */ }
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, RECIPE, 'utf8');
chmodSync(outPath, 0o644);
