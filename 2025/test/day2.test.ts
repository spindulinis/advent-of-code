import { Day2 } from "../src/day-2";

describe('Day 2 Tests', () => {
  const day2 = new Day2();

  test(`Should return 1227775554`, () => {

    const examples = ['11-22', '95-115', '998-1012', '1188511880-1188511890', '222220-222224', '1698522-1698528', '446443-446449', '38593856-38593862'];

    const result = day2.calculateFinalValues(examples);

    expect(result).toBe(1227775554);
  });
});