// Best AI Video Formula for Animation — entry program.
// Writes one formula text to /output/entry.txt (OUTPUT_DIR overrides for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Golden-frame rule (added on revision): the first approved still stays pinned
// beside the timeline, and every clip must flicker-match it before audio work.
const GOLDEN: string =
  " Golden-frame: frame1 vs approved still; knit/eye mismatch>regen.";

const ENTRY: string =
  "FLOW: sheet>stills>I2V>upscale>audio>QA; log or fail. TOOLS:Flux>Kling I2V>Topaz>ElevenLabs>CapCut. PROMPT:[STYLE]+[CHAR]+[ACT]+[CAM]. STYLE=Pixar-style 3D,soft warm light,9:16,24fps. CHAR=Milo,small orange tabby cat,big green eyes,blue knitted scarf. NEG:morph,extra limbs,text. SET:1080x1920,seed4217,CFG5.5,steps28,denoise.35,motion.45,5s. CHAR LOCK:character sheet+reference image/scene,IP-Adapter .85,CHAR verbatim,fixed seed. Drift>ref.90,denoise.25,regen. SOUND LOCK:one voice per character,Milo M01,stab.65,sim.80;rain-18dB;music piano72BPM C-major motif;-14LUFS. Shift>reuse M01. QUALITY LOCK:1080x1920>2160x3840,one style,motion.45,push-in. Flicker>motion.35+interp24. QA:face>=.84+eyes+scarf else reject seed+1; zoom-check. S1:STYLE+CHAR+alone,gentle rain,unlit lantern. S2:STYLE+CHAR+gold glow,sparkles. S3:STYLE+CHAR+friends,big umbrella,shared light." +
  GOLDEN +
  " CARRY:last-frame chain;wet scarf,rain,glow hold. Rerun same.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
