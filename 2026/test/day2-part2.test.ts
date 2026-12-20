import { Day2 } from "../src/day-2";

interface Example {
    program: string[];
    expectedResult: number;
}

describe('Day 2 Part 2 Tests', () => {
    const examples: Example[] = [
        {
            program: ['v', 'r', 'v', 'b', 'v', 'g'],
            expectedResult: 33,
        },
        {
            program: ['r', 'v', 'v', 'v', 'b', 'g'],
            expectedResult: 33,
        },
        {
            program: ['g', 'r', 'o', 'o', 'v', 'y', 'y', 'o', 'y', 'o'],
            expectedResult: 55,
        },
        {
            program: ['r', 'v', 'g', 'y', 'y', 'y', 'o', 'o', 'o', 'o'],
            expectedResult: 55,
        },
        {
            program: ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'],
            expectedResult: 103,
        },
        {
            program: ['r', 'r', 'r', 'v', 'v', 'v', 'b', 'b', 'b', 'g', 'g', 'g', 'y', 'y', 'y', 'o', 'o', 'o'],
            expectedResult: 103,
        }
    ];

    const day2 = new Day2();

    examples.forEach(({ program, expectedResult }, index) => {
        test(`Example #${index + 1}: program ${program} result should be ${expectedResult}`, () => {
            const result = day2.calculateFinalValues(program, 'roygbv', true);

            expect(result).toEqual(expectedResult);
        });
    });
});