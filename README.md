# 🇿🇦 MzansiKit

Free South African developer toolkit - SA ID, phone, bank, Rand, postal & VAT validation.

Built for South African developers, by a South African developer.

## 🚀 Tools Included

### 1. SA ID Validator - sa-id.js
Validate South African ID numbers (13 digits, Luhn check) and extract DOB, gender & citizenship.

    isValidSAID("8001015009087") // true
    getDOBFromSAID("8001015009087") // "1980-01-01"
    getGenderFromSAID("8001015009087") // "Male"
    isSACitizen("8001015009087") // true

### 2. SA Phone Validator - sa-phone.js
Validate & format South African cell numbers.

    isValidSAPhone("0821234567") // true
    formatSAPhone("0821234567") // "+27821234567"
    getNetworkFromPhone("0821234567") // "Vodacom"

### 3. Rand Formatter - sa-rand.js
Format numbers as Rand currency.

    formatRand(1299.99) // "R1,299.99"
    formatRandNoCents(1299.99) // "R1,300"
    parseRand("R1,299.99") // 1299.99

### 4. SA Bank Account Validator - sa-bank.js
Validate bank accounts & get bank name from branch code.

    isValidSABankAccount("123456789") // true
    getBankName("632005") // "ABSA"
    getBankName("221426") // "Capitec"

### 5. SA Postal Code & Province - sa-postal.js
Validate postal codes & get province.

    isValidSAPostalCode("4001") // true
    getProvinceFromPostalCode("4001") // "KwaZulu-Natal"
    getProvinceFromPostalCode("8001") // "Western Cape"

### 6. SA VAT Validator - sa-vat.js
Validate South African VAT numbers.

    isValidSAVAT("4123456789") // true
    formatVAT("4123456789") // "4123456789"

## 📦 How To Use

Copy any .js file into your project. No install needed. Works in browser & Node.js.

## 🤝 Contributing
Pull requests welcome! Want to add a tool? Open an issue first.

## 📄 License
MIT - Free to use for personal & commercial projects.
