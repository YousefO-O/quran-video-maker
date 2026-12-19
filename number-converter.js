const arabicNumbers = {
  0: "٠",
  1: "١",
  2: "٢",
  3: "٣",
  4: "٤",
  5: "٥",
  6: "٦",
  7: "٧",
  8: "٨",
  9: "٩",
};

export function convertNumberToArabic(englishNumber) {
  console.log(englishNumber, englishNumber.toString());
  if (englishNumber.toString().length === 1)
    return arabicNumbers[Number(englishNumber)];
  console.log(englishNumber);
  const arabicNumber = englishNumber
    .toString()
    .split("")
    .map((number) => arabicNumbers[number])
    .join("");
  return arabicNumber;
}
