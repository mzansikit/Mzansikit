// MzansiKit - SA Phone Validator
function isValidSAPhone(phone) {
  if (!phone) return false;
  let clean = phone.replace(/[\s-]/g, "");
  if (clean.startsWith("+27")) {
    return /^\+27[6-8][0-9]{8}$/.test(clean);
  }
  if (clean.startsWith("0")) {
    return /^0[6-8][0-9]{8}$/.test(clean);
  }
  return false;
}
function formatSAPhone(phone) {
  if (!isValidSAPhone(phone)) return null;
  let clean = phone.replace(/[\s-]/g, "");
  if (clean.startsWith("0")) {
    return "+27" + clean.substring(1);
  }
  return clean;
}
function formatLocalPhone(phone) {
  if (!isValidSAPhone(phone)) return null;
  let clean = phone.replace(/[\s-]/g, "");
  if (clean.startsWith("+27")) {
    return "0" + clean.substring(3);
  }
  return clean;
}
