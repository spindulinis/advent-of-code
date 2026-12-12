import { Day1 } from "../src/day-1";

interface Example {
    ids: string[];
    expectedTopThreeResult: number;
    expectedBottomThreeResult: number;
}

describe('Day 1 Tests', () => {
    const examples: Example[] = [
        {
            ids: ['10', '20', '20', '50', '5'],
            expectedTopThreeResult: 10000,
            expectedBottomThreeResult: 2500
        },
        {
            ids: ['10', '20', '20', '50', '5', '3', '3', '10', '10', '10'],
            expectedTopThreeResult: 600,
            expectedBottomThreeResult: 5000
        },
        {
            ids: ['57', '57', '55', '57', '76', '78', '57', '45', '43', '78', '43', '76', '43', '78', '57', '45', '57', '76', '43', '43', '76'],
            expectedTopThreeResult: 186276,
            expectedBottomThreeResult: 193050
        }
    ];

    const day1 = new Day1();

    examples.forEach(({ ids, expectedTopThreeResult, expectedBottomThreeResult }, index) => {
        test(`Part 1, Example #${index + 1}: ids ${ids} result should be ${expectedTopThreeResult}`, () => {
            const result = day1.calculateFinalValues(ids);

            expect(result).toEqual(expectedTopThreeResult);
        });
        test(`Part 2, Example #${index + 1}: ids ${ids} result should be ${expectedBottomThreeResult}`, () => {
            const result = day1.calculateFinalValues(ids, "asc");

            expect(result).toEqual(expectedBottomThreeResult);
        });
    });
});