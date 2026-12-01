// MzansiKit - SA Postal Code & Province
function isValidSAPostalCode(code) {
  if (!code) return false;
  let clean = code.toString().replace(/\D/g, "");
  return clean.length === 4 && parseInt(clean) >= 1000 && parseInt(clean) <= 9999;
}
function getProvinceFromPostalCode(code) {
  if (!isValidSAPostalCode(code)) return null;
  let num = parseInt(code);
  if (num >= 1000 && num <= 1999) return "Gauteng";
  if (num >= 2000 && num <= 2999) return "Gauteng";
  if (num >= 3000 && num <= 3999) return "KwaZulu-Natal";
  if (num >= 4000 && num <= 4999) return "KwaZulu-Natal";
  if (num >= 5000 && num <= 5999) return "Eastern Cape";
  if (num >= 6000 && num <= 6999) return "Western Cape";
  if (num >= 7000 && num <= 7999) return "Western Cape";
  if (num >= 8000 && num <= 8999) return "Northern Cape";
  return "Other Province";
}
