// MzansiKit - SA Bank Account Validator
function isValidSABankAccount(accountNumber) {
  if (!accountNumber) return false;
  let clean = accountNumber.toString().replace(/\D/g, "");
  if (clean.length < 6 || clean.length > 11) return false;
  return true;
}
function formatBankAccount(accountNumber) {
  if (!accountNumber) return null;
  return accountNumber.toString().replace(/\D/g, "");
}
function getBankName(branchCode) {
  const banks = {
    "632005": "ABSA",
    "221426": "Capitec",
    "250655": "First National Bank (FNB)",
    "198765": "Nedbank",
    "051001": "Standard Bank",
    "470010": "African Bank",
    "588000": "TymeBank"
  };
  return banks[branchCode] || "Unknown Bank";
}
