#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { lintCoretaxXml, normalizeNpwp16, validateNitku22 } from "../src/validator.mjs";

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
  console.log(`id-coretax-validator (MIT)
Validasi NPWP 16 digit, NITKU 22 digit, korupsi Excel E+15, dan XML Coretax DJP.

Usage:
  npx id-coretax-validator --npwp 0123456789012345
  npx id-coretax-validator --nitku 0123456789012345000000
  npx id-coretax-validator --xml ./faktur.xml

Alat gratis tanpa unggah data (Rp 0): https://bisnisoka.com/alat/validasi-npwp16-nitku
`);
  process.exit(0);
}

const npwpIdx = args.indexOf("--npwp");
const nitkuIdx = args.indexOf("--nitku");
const xmlIdx = args.indexOf("--xml");

let result;
if (npwpIdx !== -1) result = normalizeNpwp16(args[npwpIdx + 1]);
else if (nitkuIdx !== -1) result = validateNitku22(args[nitkuIdx + 1]);
else if (xmlIdx !== -1) result = lintCoretaxXml(readFileSync(args[xmlIdx + 1], "utf8"));
else {
  console.error("Provide --npwp, --nitku, or --xml.");
  process.exit(2);
}

console.log(JSON.stringify(result, null, 2));
process.exit(result.valid ? 0 : 1);
