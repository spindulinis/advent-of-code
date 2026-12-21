import * as fs from 'fs';
import * as path from 'path';

export class Day3 {
    public run(filePath = 'src/day-3/input-test'): void {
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

        for (let l = 0; l < grid.length; l++) {
            const row = grid[l];
            if (!row) continue;

            const treeLocations = [];
            for (let i = 0; i < gridWidth; i++) {
                if (row[i] === '#') {
                    treeLocations.push(i);
                }
                const isRowEnd = i + 1 === gridWidth;
                if (isRowEnd && treeLocations.length > 0) {
                    for (let y = 0; y < treeLocations.length; y++) {
                        const cornerA = treeLocations[y];
                        if (cornerA === undefined) {
                            throw new Error('No cornerA!');
                        }
                        for (let k = y + 1; k < treeLocations.length; k++) {
                            const cornerB = treeLocations[k];
                            if (cornerB === undefined) {
                                throw new Error('No cornerB!');
                            }
                            const cornerCDRowNumber = cornerB - cornerA;
                            const cornerCDRow = grid[l + cornerCDRowNumber];
                            if (!cornerCDRow) {
                                continue;
                            }
                            if (cornerCDRow[cornerA] === '#' && cornerCDRow[cornerB] === '#') {
                                console.log('SQUARE!!!')
                            }
                        }
                    }
                }
            }
        }

        return 'NOT WORKING';
    }
}