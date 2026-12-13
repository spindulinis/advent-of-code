import { Day2 } from "../src/day-2";

interface Example {
    program: string[];
    expectedResult: number;
}

describe('Day 2 Tests', () => {
    const examples: Example[] = [
        {
            program: ['r', 'o', 'y', 'g', 'b', 'v'],
            expectedResult: 11,
        },
        {
            program: ['v', 'b', 'g', 'y', 'o', 'r'],
            expectedResult: 30,
        },
        {
            program: ['v', 'v', 'v', 'v', 'v', 'v'],
            expectedResult: 35,
        }
    ];

    const day2 = new Day2();

    examples.forEach(({ program, expectedResult }, index) => {
        test(`Example #${index + 1}: program ${program} result should be ${expectedResult}`, () => {
            const result = day2.calculateFinalValues(program);

            expect(result).toEqual(expectedResult);
        });
    });
});