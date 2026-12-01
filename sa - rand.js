// MzansiKit - Rand Formatter
function formatRand(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return null;
  return "R" + Number(amount).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function formatRandNoCents(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return null;
  return "R" + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function parseRand(randString) {
  if (!randString) return null;
  let clean = randString.replace(/[^0-9.-]/g, "");
  let num = parseFloat(clean);
  return isNaN(num) ? null : num;
}
