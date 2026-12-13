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

            const topThreeResult = this.calculateFinalValues(program);

            console.log("------------------------------------------");
            console.log(`Result (Part 1): ${topThreeResult}`);
            console.log("------------------------------------------");
        } catch (error) {
            console.error("Error reading the file:");
            console.log(error);
        }
    }

    public calculateFinalValues(program: string[], waypoints = 'roygbv') {
        let atPoint = waypoints.at(0) ?? 'r';
        let distance = 0;
        for (const programPoint of program) {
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
}