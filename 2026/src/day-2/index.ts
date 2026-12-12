import * as fs from 'fs';
import * as path from 'path';

export class Day2 {
    public run(filePath = 'src/day-2/input-test'): void {
        console.log("------------------------------------------");
        console.log("Hello from Day 2!");
        console.log("------------------------------------------");
        try {
            const absolutePath = path.resolve(filePath);
            const fileContent = fs.readFileSync(absolutePath, 'utf-8');

            const waypoints = [...fileContent]
                .map(char => char.trim())
                .filter(char => char.length > 0);

            const topThreeResult = this.calculateFinalValues(waypoints, 'obbvb');

            console.log("------------------------------------------");
            console.log(`Result (Part 1): ${topThreeResult}`);
            console.log("------------------------------------------");
        } catch (error) {
            console.error("Error reading the file:");
            console.log(error);
        }
    }

    public calculateFinalValues(waypoints: string[], program: string) {
        const programWaypoints = [...program];

        let distance = 0;
        for (const programWaypoint of programWaypoints) {
            for (let i = distance + 1; i <= waypoints.length; i++) {
                distance += 1;
                if (programWaypoint === waypoints[i]) {
                    break;
                }
            }
        }

        return distance;
    }
}