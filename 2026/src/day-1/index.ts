import * as fs from 'fs';
import * as path from 'path';
import { IdCount } from './id-count.interface';

export class Day1 {
  public run(filePath = 'src/day-1/input'): void {
    console.log("------------------------------------------");
    console.log("Hello from Day 1!");
    console.log("------------------------------------------");
    try {
      const absolutePath = path.resolve(filePath);
      const fileContent = fs.readFileSync(absolutePath, 'utf-8');

      const ids = fileContent
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const topThreeResult = this.calculateFinalValues(ids);
      const bottomThreeResult = this.calculateFinalValues(ids, "asc");

      console.log("------------------------------------------");
      console.log(`Top three Result (Part 1): ${topThreeResult}`);
      console.log(`Bottom three Result (Part 2): ${bottomThreeResult}`);
      console.log("------------------------------------------");
    } catch (error) {
      console.error("Error reading the file:");
      console.log(error);
    }
  }

  public calculateFinalValues(ids: string[], sort: "desc" | "asc" = "desc") {
    const uniqueIds = [...new Set(ids)];
    const topThreeIds = this.countIdsInList(uniqueIds, ids)
      .sort((a, b) => sort == "desc" ? b.count - a.count : a.count - b.count)
      .slice(0, 3);

    return topThreeIds.reduce((acc, item) => acc * Number(item.id), 1)
  }

  private countIdsInList(uniqueIds: string[], allIds: string[]): IdCount[] {
    return uniqueIds
      .map(uniqueId => {
        return {
          id: uniqueId,
          count: allIds.filter(idInList => idInList === uniqueId).length
        };
      });
  }
}