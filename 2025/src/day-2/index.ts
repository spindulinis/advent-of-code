import path from "path";
import fs from "fs";

export class Day2 {

  constructor() {
  }

  public run(filePath = 'src/day-2/input'): void {
    console.log("------------------------------------------");
    console.log("Hello from Day 2!");
    console.log("------------------------------------------");
    try {
      const absolutePath = path.resolve(filePath);
      const fileContent = fs.readFileSync(absolutePath, 'utf-8');

      const range = fileContent
        .split(',')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const result = this.calculateFinalValues(range);

      console.log("------------------------------------------");
      console.log(`Total sum of invalid ids: ${result}`);
      console.log("------------------------------------------");
    } catch (error) {
      console.error("Error reading the file:");
      console.log(error);
    }
  }

  public calculateFinalValues(ranges: string[]): number {
    let invalidIds: number[] = [];
    ranges.forEach(example => {
      invalidIds.push(...this.findInvalidIds(example));
    });

    return invalidIds.reduce((acc, curr) => acc + curr, 0);
  }

  private findInvalidIds(idRange: string) {
    console.log(`Checking range: ${idRange}`);
    const [min, max] = idRange.split('-').map(Number);
    let invalidIds = [];
    for (let i = min; i <= max; i++) {
      console.log(`Checking id: ${i}`);
      if (!this.isValidId(i)) {
        invalidIds.push(i);
      }
    }
    console.log("------------------------------------------");
    console.log(invalidIds);
    console.log("------------------------------------------");
    return invalidIds;
  }

  private isValidId(id: number): boolean {
    const stringId = id.toString();

    if (stringId.length % 2 !== 0) return true;

    const middle = stringId.length / 2;
    const part1 = stringId.slice(0, middle);
    const part2 = stringId.slice(middle);

    return part1 !== part2;
  }
}