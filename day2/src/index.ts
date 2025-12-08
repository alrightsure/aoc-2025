import { task1, task2 } from "./tasks";

const task1Result = await task1("./src/inputs/input.txt");
console.log("Task 1 result:", task1Result);

const task2Result = await task2("./src/inputs/input.txt");
console.log("Task 2 result:", task2Result);