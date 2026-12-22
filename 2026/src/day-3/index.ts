import * as fs from 'fs';
import * as path from 'path';

export class Day3 {
    private TREE_CHAR = '#';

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
        let squareCount = 0;

        for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
            const row = grid[rowIndex];
            if (!row) continue;

            const treeLocations = [];
            for (let columnIndex = 0; columnIndex < gridWidth; columnIndex++) {
                if (row[columnIndex] === this.TREE_CHAR) {
                    treeLocations.push(columnIndex);
                }
                const isRowEnd = columnIndex + 1 === gridWidth;
                if (isRowEnd && treeLocations.length > 0) {
                    for (let i = 0; i < treeLocations.length; i++) {
                        const cornerA = treeLocations[i];
                        if (cornerA === undefined) {
                            throw new Error('No cornerA!');
                        }
                        for (let k = i + 1; k < treeLocations.length; k++) {
                            const cornerB = treeLocations[k];
                            if (cornerB === undefined) {
                                throw new Error('No cornerB!');
                            }
                            const cornerCDRowNumber = cornerB - cornerA;
                            const cornerCDRow = grid[rowIndex + cornerCDRowNumber];
                            if (!cornerCDRow) {
                                continue;
                            }

                            if (
                                cornerCDRow[cornerA] === this.TREE_CHAR &&
                                cornerCDRow[cornerB] === this.TREE_CHAR
                            ) {
                                squareCount++;
                            }
                        }
                    }
                }
            }
        }

        return squareCount;
    }
}