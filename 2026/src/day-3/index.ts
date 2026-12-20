import * as fs from 'fs';
import * as path from 'path';

export class Day3 {
    public run(filePath = 'src/day-3/input'): void {
        console.log("------------------------------------------");
        console.log("Hello from Day 3!");
        console.log("------------------------------------------");
        try {
            const absolutePath = path.resolve(filePath);
            const fileContent = fs.readFileSync(absolutePath, 'utf-8');

            const grid: string[][] = fileContent
                .replace(/\r\n/g, '\n')
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0)
                .map(line => [...line]);

            const resultPart1 = this.calculateFinalValues(grid);

            console.log("------------------------------------------");
            console.log(`Result (Part 1): ${resultPart1}`);
            console.log("------------------------------------------");
        } catch (error) {
            console.error("Error reading the file:");
            console.log(error);
        }
    }

    public calculateFinalValues(grid: string[][]) {
        const firstRow = grid[0];

        if (!firstRow) {
            return 'Grid is EMPTY!!!';
        }

        const gridWidth = firstRow?.length ?? 0;

        for (let i = 0; i < gridWidth; i++) {
            console.log(firstRow[i])
            if (firstRow[i] === '#') {
                console.log('It is a tree!!')
            }
        }

        return 'NOT WORKING';
    }
}