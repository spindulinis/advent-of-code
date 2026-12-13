import { Day2 } from "../src/day-2";

interface Example {
    waypoints: string[];
    program: string;
    expectedResult: number;
}

describe('Day 2 Tests', () => {
    const examples: Example[] = [
        {
            waypoints: ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'],
            program: 'obbvb',
            expectedResult: 16,
        },
        {
            waypoints: ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'],
            program: 'roygbv',
            expectedResult: 11,
        },
        {
            waypoints: ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'],
            program: 'vbgyor',
            expectedResult: 30,
        },
        {
            waypoints: ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'],
            program: 'vvvvvv',
            expectedResult: 35,
        }
    ];

    const day2 = new Day2();

    examples.forEach(({ waypoints, program, expectedResult }, index) => {
        test(`Example #${index + 1}: program ${program} result should be ${expectedResult}`, () => {
            const result = day2.calculateFinalValues(waypoints, program);

            expect(result).toEqual(expectedResult);
        });
    });
});