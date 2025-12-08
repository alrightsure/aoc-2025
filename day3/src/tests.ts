import { expect, test } from "bun:test";
import { task1, task2 } from "./tasks";

test("task1", async () => {
  expect(await task1("./src/input/example.txt")).toBe(357);
})

test("task2", async () => {
  expect(await task2("./src/input/example.txt")).toBe(3121910778619);
})