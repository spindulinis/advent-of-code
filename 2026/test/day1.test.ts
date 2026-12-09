import { Day1 } from "../src/day-1";

export interface Example {
    expectedResult: number;
    ids: string[];
}

describe('Day 1 Tests', () => {
    const examples: Example[] = [
        {
            ids: ['10', '20', '20', '50', '5'],
            expectedResult: 10000
        },
        {
            ids: ['10', '20', '20', '50', '5', '3', '3', '10', '10', '10'],
            expectedResult: 600
        },
    ];

    const day1 = new Day1();

    examples.forEach(({ expectedResult, ids }, index) => {
        test(`Example #${index + 1}: ids ${ids} result should be ${expectedResult}`, () => {
            const result = day1.calculateFinalValues(ids);

            expect(result).toEqual(expectedResult);
        });
    });
});