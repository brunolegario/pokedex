import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "TESTing  One Two THREE ",
    expected: ["testing", "one", "two", "three"],
  },
  {
    input: "   Mixed CASE   Input  ",
    expected: ["mixed", "case", "input"],
  },
  {
    input: "singleword",
    expected: ["singleword"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
