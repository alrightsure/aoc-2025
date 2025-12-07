export async function task1(path: string) {
  const instructions = await readFile(path);

  let currentValue = 50;
  let zeroCount = 0;
  for (const instruction of instructions) {
    currentValue = (currentValue + instruction) % 100;

    if (currentValue === 0) {
      zeroCount++;
    }
  }
  
  return zeroCount;
}

export async function task2(path: string) {
  const instructions = await readFile(path);

  let currentValue = 50;
  let zeroCount = 0;
  for (const instruction of instructions) {
    const rawValue = currentValue + instruction;

    if (instruction > 0) {
      zeroCount += Math.floor((rawValue) / 100) - Math.floor((currentValue) / 100);
    } else if (instruction < 0) {
      zeroCount += Math.floor((currentValue - 1) / 100) - Math.floor((rawValue - 1) / 100);
    }

    currentValue = ((rawValue % 100) + 100) % 100;
  }

  return zeroCount;
}

const readFile = async (path: string) => {
  const content =  await Bun.file(path).text();
  const lines = content.split("\n");
  const instructions: number[] = [];

  for (const line of lines) {
    const direction = line[0];
    const steps = parseInt(line.slice(1));

    if (direction === "L") {
      instructions.push(-steps);
    } else {
      instructions.push(steps);
    }
  }

  return instructions;
}