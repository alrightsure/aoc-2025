export async function task1(path: string) {
  const ranges = await readFile(path);
  const invalidIds: number[] = [];

  for (const range of ranges) {
    for (const id of range) {
      const idString = id.toString();
      if (isRepeatingPatternTwice(idString)) {
        invalidIds.push(id);
      } else {
        if (idString.startsWith("0") && idString.length > 1) {
          invalidIds.push(id);
        }
      }
    }
  }

  return invalidIds.reduce((acc, id) => acc + id, 0);
}

export async function task2(path: string) {
  const ranges = await readFile(path);
  const invalidIds: number[] = [];

  for (const range of ranges) {
    for (const id of range) {
      const idString = id.toString();
      if (isRepeatingPatternTwiceOrMore(idString)) {
        invalidIds.push(id);
      }
    }
  }

  return invalidIds.reduce((acc, id) => acc + id, 0);
}

const readFile = async (path: string) => {
  const content = await Bun.file(path).text();
  const ids = content.split(",");

  return ids.map((id) => {
    const [start, end] = id.split("-");
    if (!start || !end) {
      throw new Error(`Invalid id: ${id}`);
    }
    if (isNaN(parseInt(start)) || isNaN(parseInt(end))) {
      throw new Error(`Invalid id: ${id}`);
    }

    const rangeArray = Array.from({ length: parseInt(end) - parseInt(start) + 1 }, (_, i) => parseInt(start) + i);
    return rangeArray;
  });
}

const isRepeatingPatternTwice = (id: string) => {
  const idLength = id.length;
  
  // Only check if string length is even (pattern repeated exactly twice)
  if (idLength % 2 !== 0) return false;
  
  const half = idLength / 2;
  const firstHalf = id.slice(0, half);
  const secondHalf = id.slice(half);
  
  return firstHalf === secondHalf;
}

const isRepeatingPatternTwiceOrMore = (id: string) => {
  const idLength = id.length;
  
  for (let patternLength = 1; patternLength <= idLength / 2; patternLength++) {
    if (idLength % patternLength === 0) {
      const pattern = id.slice(0, patternLength);
      if (pattern.repeat(idLength / patternLength) === id) {
        return true;
      }
    }
  }
  return false;
}