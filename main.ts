import { join, resolve, isAbsolute } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// One Packet, One Genius Upgrade — u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// The entry is a single vivid sentence, 180 characters at most, naming the
// single best real-world upgrade for a packet of instant noodles.
// The upgrade: bloom the seasoning sachet in smoking-hot oil (a tempering /
// tadka-style bloom) before it meets the broth, so the aromatics wake up and
// the bowl arrives glossy, fragrant and alive instead of flat and dusty.
const ENTRY =
  "Bloom the seasoning sachet in a spoonful of smoking-hot oil until it hisses and turns fragrant, then pour it over the noodles so the broth arrives glossy, golden and alive.";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
// Never delete the output directory: create it if missing, leave it alone otherwise.
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(dir, "entry.txt")}`);
