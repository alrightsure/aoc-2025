export async function task1(path: string) {
  const banks = await readFile(path);

  const totalJoltage = banks.reduce((acc, bank) => {
    return acc + calculateMaxJoltage(bank, 2);
  }, 0);

  return totalJoltage;
}

export async function task2(path: string) {
  const banks = await readFile(path);

  const totalJoltage = banks.reduce((acc, bank) => {
    return acc + calculateMaxJoltage(bank, 12);
  }, 0);

  return totalJoltage;
}

const readFile = async (path: string) => {
  const content = await Bun.file(path).text();
  const lines = content.split("\n");
  return lines.map((line) => line.split("").map((char) => parseInt(char)));
}

const calculateMaxJoltage = (bank: number[], digits: number) => {
  const selectedDigits: number[] = [];
  let startIndex = 0;

  for (let i = 0; i < digits; i++) {
    const remaining = bank.slice(startIndex, bank.length - (digits - i - 1));
    const maxValue = Math.max(...remaining);
    const maxIndex = bank.indexOf(maxValue, startIndex);

    selectedDigits.push(maxValue);
    startIndex = maxIndex + 1;
  }

  return parseInt(selectedDigits.join(""));
}