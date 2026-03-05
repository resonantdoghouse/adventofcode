// question: https://adventofcode.com/2024/day/2

const input = `
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
`;

const reports = input
  .trim()
  .split("\n")
  .map((line) => line.split(" ").map(Number));

function check(arr, skipIdx = -1) {
  let prev = -1;
  let direction = 0;

  for (let i = 0; i < arr.length; i++) {
    if (i === skipIdx) continue;

    if (prev !== -1) {
      const diff = arr[i] - prev;
      const absDiff = Math.abs(diff);

      if (absDiff < 1 || absDiff > 3) return { safe: false, errorAt: i };

      const currentDir = diff > 0 ? 1 : -1;
      if (direction !== 0 && currentDir !== direction) {
        return { safe: false, errorAt: i };
      }
      direction = currentDir;
    }
    prev = arr[i];
  }
  return { safe: true };
}

function part1(reports) {
  let count = 0;
  for (const report of reports) {
    if (check(report).safe) count++;
  }
  return count;
}

function part2(reports) {
  let count = 0;
  for (const report of reports) {
    const firstCheck = check(report);
    if (firstCheck.safe) {
      count++;
      continue;
    }

    const i = firstCheck.errorAt;
    if (
      check(report, i).safe ||
      check(report, i - 1).safe ||
      (i > 1 && check(report, i - 2).safe) ||
      check(report, 0).safe
    ) {
      count++;
    }
  }
  return count;
}

console.log("Part 1:", part1(reports));
console.log("Part 2:", part2(reports));
