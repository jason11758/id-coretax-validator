/**
 * id-coretax-validator (MIT)
 * Validator deterministik lokal untuk NPWP 16 digit, NITKU 22 digit, korupsi Excel E+15, dan tag XML Coretax DJP.
 * Versi browser gratis (Rp 0, 0 byte diunggah): https://bisnisoka.com/alat/validasi-npwp16-nitku
 */

export function detectExcelScientificCorruption(value) {
  return /^\d+(?:[.,]\d+)?E\+\d+$/i.test(String(value || "").trim());
}

export function normalizeNpwp16(raw) {
  const s = String(raw || "").trim();
  if (detectExcelScientificCorruption(s)) {
    return { valid: false, reason: "EXCEL_E15_CORRUPTION", normalized: null };
  }
  const digits = s.replace(/\D/g, "");
  if (digits.length === 15) {
    return { valid: true, convertedFrom15: true, normalized: `0${digits}`, nitku: `0${digits}000000` };
  }
  if (digits.length === 16) {
    return { valid: true, convertedFrom15: false, normalized: digits, nitku: `${digits}000000` };
  }
  return { valid: false, reason: `INVALID_LENGTH_${digits.length}`, normalized: null };
}

export function validateNitku22(raw) {
  const s = String(raw || "").trim();
  if (detectExcelScientificCorruption(s)) {
    return { valid: false, reason: "EXCEL_E15_CORRUPTION" };
  }
  const digits = s.replace(/\D/g, "");
  if (digits.length !== 22) {
    return { valid: false, reason: `INVALID_LENGTH_${digits.length}` };
  }
  return { valid: true, npwp16: digits.slice(0, 16), branchSuffix: digits.slice(16) };
}

export function lintCoretaxXml(xmlText) {
  const errors = [];
  const warnings = [];
  const xml = String(xmlText || "");

  if (/<BuyerAddress>/i.test(xml)) {
    errors.push("Found <BuyerAddress>; official Coretax TaxInvoice XSD expects <BuyerAdress> (single 'd').");
  }
  if (/E\+\d{2}/i.test(xml)) {
    errors.push("Detected Excel scientific notation (E+15) inside XML payload.");
  }
  const unitMatches = xml.match(/<Unit>([^<]+)<\/Unit>/g) || [];
  for (const m of unitMatches) {
    const val = m.replace(/<\/?Unit>/g, "").trim();
    if (!/^UM\.\d{4}$/.test(val)) {
      warnings.push(`Unit code '${val}' does not match Coretax UM.xxxx format.`);
    }
  }
  return { valid: errors.length === 0, errors, warnings };
}
