import assert from "node:assert/strict";
import { lintCoretaxXml, normalizeNpwp16, validateNitku22 } from "../src/validator.mjs";

assert.equal(normalizeNpwp16("12.345.678.9-012.345").normalized, "0123456789012345");
assert.equal(normalizeNpwp16("3.17405E+15").valid, false);
assert.equal(validateNitku22("0123456789012345000000").valid, true);
assert.equal(lintCoretaxXml("<TaxInvoice><BuyerAddress>Jakarta</BuyerAddress></TaxInvoice>").valid, false);
assert.equal(lintCoretaxXml("<TaxInvoice><BuyerAdress>Jakarta</BuyerAdress><Unit>UM.0018</Unit></TaxInvoice>").valid, true);
console.log("ALL id-coretax-validator UNIT TESTS PASSED");
