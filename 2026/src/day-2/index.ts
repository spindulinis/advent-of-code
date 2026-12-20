import * as fs from 'fs';
import * as path from 'path';

export class Day2 {
    public run(filePath = 'src/day-2/input'): void {
        console.log("------------------------------------------");
        console.log("Hello from Day 2!");
        console.log("------------------------------------------");
        try {
            const absolutePath = path.resolve(filePath);
            const fileContent = fs.readFileSync(absolutePath, 'utf-8');

            const program = [...fileContent]
                .map(char => char.trim())
                .filter(char => char.length > 0);

            const resultPart1 = this.calculateFinalValues(program);
            const resultPart2 = this.calculateFinalValues(program, 'roygbv', true);

            console.log("------------------------------------------");
            console.log(`Result (Part 1): ${resultPart1}`);
            console.log(`Result (Part 2): ${resultPart2}`);
            console.log("------------------------------------------");
        } catch (error) {
            console.error("Error reading the file:");
            console.log(error);
        }
    }

    public calculateFinalValues(program: string[], waypoints = 'roygbv', sortBefore = false) {
        let preparedProgram = program;
        if (sortBefore) {
            preparedProgram = this.sortByRank(program);
        }

        let atPoint = waypoints.at(0) ?? 'r';
        let distance = 0;
        for (const programPoint of preparedProgram) {
            distance += this.calculateDistance(atPoint, programPoint, waypoints);
            atPoint = programPoint;
        }

        return distance;
    }

    private calculateDistance(from: string, to: string, waypoints: string) {
        const distanceFrom = waypoints.indexOf(from);
        const distanceTo = waypoints.indexOf(to);

        return ((distanceTo - distanceFrom + waypoints.length - 1) % waypoints.length) + 1;
    }

    private sortByRank(program: string[]) {
        const rankByLetter = new Map<string, number>(
            [
                { letter: 'r', rank: 1 },
                { letter: 'v', rank: 2 },
                { letter: 'b', rank: 3 },
                { letter: 'g', rank: 4 },
                { letter: 'y', rank: 5 },
                { letter: 'o', rank: 6 },
            ].map(({ letter, rank }): [string, number] => [letter, rank])
        );
        return program.sort((a, b) => {
            const rankA = rankByLetter.get(a) ?? Number.MAX_SAFE_INTEGER;
            const rankB = rankByLetter.get(b) ?? Number.MAX_SAFE_INTEGER;
            return rankA - rankB;
        });
    }
}