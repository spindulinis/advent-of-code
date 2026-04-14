import { Day1 } from "../src/day-1";

export interface Example {
  currentValue: number;
  endValue: number;
  totalTimesPointedAtZero: number;
  instructions: string[];
}

describe('Day 1 Tests', () => {
  const examples: Example[] = [
    {
      currentValue: 11,
      endValue: 0,
      totalTimesPointedAtZero: 1,
      instructions: ['R8', 'L19']
    },
    {
      currentValue: 5,
      endValue: 0,
      totalTimesPointedAtZero: 1,
      instructions: ['L10', 'R5']
    },
    {
      currentValue: 10,
      endValue: 20,
      totalTimesPointedAtZero: 0,
      instructions: ['R10', 'R100', 'R100']
    },
    {
      currentValue: 20,
      endValue: 10,
      totalTimesPointedAtZero: 0,
      instructions: ['L10', 'L100', 'L100']
    },
    {
      currentValue: 50,
      endValue: 89,
      totalTimesPointedAtZero: 1,
      instructions: ['L50', 'L9', 'L2']
    },
    {
      currentValue: 50,
      endValue: 31,
      totalTimesPointedAtZero: 1,
      instructions: ['L50', 'L9', 'L2', 'R42']
    },
    {
      currentValue: 50,
      endValue: 72,
      totalTimesPointedAtZero: 1,
      instructions: ['L50', 'L9', 'L2', 'R42', 'R41']
    },
    {
      currentValue: 50,
      endValue: 77,
      totalTimesPointedAtZero: 1,
      instructions: ['L50', 'L9', 'L2', 'R42', 'R41', 'R5']
    },
    {
      currentValue: 50,
      endValue: 0,
      totalTimesPointedAtZero: 2,
      instructions: ['L50', 'L9', 'L2', 'R42', 'R41', 'R5', 'R23']
    },
    {
      currentValue: 50,
      endValue: 32,
      totalTimesPointedAtZero: 3,
      instructions: ['L68', 'L30', 'R48', 'L5', 'R60', 'L55', 'L1', 'L99', 'R14', 'L82']
    },
  ];

  const day1 = new Day1();

  examples.forEach(({ currentValue, endValue, totalTimesPointedAtZero, instructions }, index) => {
    test(`Example #${index + 1}: starting at ${currentValue} should end at ${endValue}`, () => {
      const {
        currentDialValue,
        totalTimesPointedAtZero: resultTotalTimesPointedAtZero
      } = day1.calculateFinalValues(currentValue, instructions);

      expect(currentDialValue).toBe(endValue);
      expect(resultTotalTimesPointedAtZero).toBe(totalTimesPointedAtZero);
    });
  });
});