import { expect, test } from "bun:test";
import { task1, task2 } from "./tasks";

test("task1", async () => {
  expect(await task1("./src/inputs/example.txt")).toBe(13);
})

test("task2", async () => {
  expect(await task2("./src/inputs/example.txt")).toBe(43);
})