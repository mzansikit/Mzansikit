// MzansiKit - SA ID Validator
function isValidSAID(id) {
  if (!id || id.length !== 13) return false;
  if (!/^[0-9]+$/.test(id)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    let digit = parseInt(id[i]);
    if (i % 2 === 0) {
      sum += digit;
    } else {
      let doubled = digit * 2;
      sum += Math.floor(doubled / 10) + (doubled % 10);
    }
  }
  let checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(id[12]);
}
