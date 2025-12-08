export async function task1(path: string) {
  const grid = await readFile(path);
  return getAccessibleRolls(grid).length;
}

export async function task2(path: string) {
  const grid = await readFile(path);
  let totalRolls = 0;

  while (true) {
    const accessibleRolls = getAccessibleRolls(grid);
    
    if (accessibleRolls.length === 0) {
      break;
    } 
    
    for (const roll of accessibleRolls) {
      grid[roll.row]![roll.column] = "x";
    }
    totalRolls += accessibleRolls.length;
  }

  return totalRolls;
}

const readFile = async (path: string) => {
  const content = await Bun.file(path).text();
  return content.split("\n").map((line) => line.split(""));
}

const getAccessibleRolls = (grid: string[][]) => {
  const accessibleRolls: { row: number, column: number }[] = [];

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < (grid[i]?.length ?? 0); j++) {
      const cell = grid[i]?.at(j);
      if (cell === ".") {
        continue;
      }

      if (cell === "@") {
        const surroundingCells = getSurroundingCells(grid, i, j);
        const nearbyRolls = surroundingCells.reduce((acc, cell) => {
          if (cell === "@") {
            return acc + 1;
          }
          return acc;
        }, 0);

        if (nearbyRolls < 4) {
          accessibleRolls.push({ row: i, column: j });
        }
      }
    }
  }

  return accessibleRolls;
}

const getSurroundingCells = (grid: string[][], rowIndex: number, cellIndex: number) => {
  const row = grid[rowIndex];
  const cell = row?.[cellIndex];

  if (!cell) {
    return [];
  }

  return [
    grid[rowIndex - 1]?.[cellIndex - 1],
    grid[rowIndex - 1]?.[cellIndex],
    grid[rowIndex - 1]?.[cellIndex + 1],
    grid[rowIndex]?.[cellIndex - 1],
    grid[rowIndex]?.[cellIndex + 1],
    grid[rowIndex + 1]?.[cellIndex - 1],
    grid[rowIndex + 1]?.[cellIndex],
    grid[rowIndex + 1]?.[cellIndex + 1],
  ].filter((cell) => cell !== undefined);
}