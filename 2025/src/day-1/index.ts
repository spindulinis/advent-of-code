import * as fs from 'fs';
import * as path from 'path';

export class Day1 {
  private DIAL_VALUES: number[] = [];

  constructor() {
    this.DIAL_VALUES = this.getDialValues();
  }

  public run(filePath = 'src/day-1/input', startValue: number = 50): void {
    console.log("------------------------------------------");
    console.log("Hello from Day 1!");
    console.log("------------------------------------------");
    try {
      const absolutePath = path.resolve(filePath);
      const fileContent = fs.readFileSync(absolutePath, 'utf-8');

      const instructions = fileContent
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const result = this.calculateFinalValues(startValue, instructions);

      console.log("------------------------------------------");
      console.log(`Final Position: ${result.currentDialValue}`);
      console.log(`Total Zero Hits: ${result.totalTimesPointedAtZero}`);
      console.log("------------------------------------------");
    } catch (error) {
      console.error("Error reading the file:");
      console.log(error);
    }
  }

  public calculateFinalValues(currentValue: number, instructions: string[]) {
    let currentDialValue = currentValue;
    let totalTimesPointedAtZero = 0;
    instructions.forEach(instruction => {
      currentDialValue = this.rotateDial(instruction, currentDialValue);
      if (currentDialValue === 0) totalTimesPointedAtZero++;
      console.log(`  Applied ${instruction} -> New Value: ${currentDialValue}`);
    })
    console.log(`Times pointed at zero ${totalTimesPointedAtZero}`);

    return { currentDialValue, totalTimesPointedAtZero }
  }

  private rotateDial(instructions: string, currentValue: number) {
    const { direction, rotations } = this.getDirectionAndRotations(instructions);
    const size = this.DIAL_VALUES.length;
    let newValue = currentValue;

    if (direction === 'R') {
      newValue = (currentValue + rotations) % size;
    }

    if (direction === 'L') {
      newValue = (currentValue - rotations) % size;
      if (newValue < 0) newValue += size;
    }

    return newValue;
  }

  private getDialValues(): number[] {
    return [...Array(100).keys()];
  }

  private getDirectionAndRotations(value: string): { direction: string, rotations: number } {
    const direction = value.slice(0, 1);
    const rotations = parseInt(value.slice(1));

    return { direction, rotations };
  }
}