export async function task1(path: string) {
  const { freshRanges, ids } = await readFile(path);
  let freshIngredients = 0;

  for (const id of ids) {
    const idNumber = parseInt(id);

    for (const range of freshRanges) {
      if (idNumber >= range.start && idNumber <= range.end) {
        freshIngredients++;
        break;
      }
    }
  }

  return freshIngredients;
}

export async function task2(path: string) {
  const { freshRanges } = await readFile(path);
  const sortedRanges = [...freshRanges].sort((a, b) => a.start - b.start);

  const mergedRanges: {start: number, end: number}[] = [];
  for (const range of sortedRanges) {
    const last = mergedRanges[mergedRanges.length - 1];
    if (!last || last.end < range.start - 1) {
      mergedRanges.push({...range});
    } else {
      last.end = Math.max(last.end, range.end);
    }
  }
  
  return mergedRanges.reduce((acc, range) => acc + range.end - range.start + 1, 0);
}

const readFile = async (path: string) => {
  const content = await Bun.file(path).text();
  const lines = content.split("\n");
  const freshRanges = lines.slice(0, lines.indexOf("")).map((line) => {
    const [start, end] = line.split("-");
    if (!start || !end) {
      throw new Error(`Invalid line: ${line}`);
    }
    return { start: parseInt(start), end: parseInt(end) };
  });

  const ids = lines.slice(lines.indexOf("") + 1);

  return { freshRanges, ids };
}