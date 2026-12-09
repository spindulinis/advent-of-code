import * as fs from 'fs';
import * as path from 'path';

export class Day1 {

  constructor() {
  }

  public run(filePath = 'src/day-1/input-test'): void {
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

      const result = this.calculateFinalValues(ids);

      console.log("------------------------------------------");
      console.log(`Result: ${result}`);
      console.log("------------------------------------------");
    } catch (error) {
      console.error("Error reading the file:");
      console.log(error);
    }
  }

  public calculateFinalValues(ids: string[]) {
    const uniqueIds = [...new Set(ids)];
    const idCounts = uniqueIds
      .map(id => ({ id, count: ids.filter(idInList => idInList === id).length }))
      .sort((a, b) => b.count - a.count);
    const finalThree = idCounts.slice(0, 3);

    return this.multiply(finalThree);
  }

  private multiply(idCounts: { id: string; count: number }[]) {
    return idCounts.reduce((acc, item) => acc * Number(item.id), 1);
  }
}