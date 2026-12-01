// MzansiKit - SA VAT Number Validator
function isValidSAVAT(vatNumber) {
  if (!vatNumber) return false;
  let clean = vatNumber.toString().replace(/\D/g, "");
  if (clean.length !== 10) return false;
  if (!clean.startsWith("4")) return false;
  return true;
}
function formatVAT(vatNumber) {
  if (!isValidSAVAT(vatNumber)) return null;
  return vatNumber.toString().replace(/\D/g, "");
}
