// https://adventofcode.com/2026/day/10

import { Collections } from "@/lib/collections";
import { Grid } from "@/lib/grid";
import { Numbers } from "@/lib/numbers";
import { Parse } from "@/lib/parse";
import { Point } from "@/lib/point";
import { Search } from "@/lib/search";

type ShelterOption = { shelter: number; distance: number };

export function part1(input: string) {
  const optionsByRegion = Parse.blocks(input).map(block =>
    getShelterOptions(Grid.parse(block)),
  );

  const fewestByRegion = optionsByRegion.map(options =>
    Collections.minOf(getShelterAssignments(options), getTotalDistance),
  );

  return Numbers.product(fewestByRegion);
}

export function part2(input: string) {
  const regions = Parse.blocks(input).map(block => Grid.parse(block));

  const fewestByRegion = regions.map(grid => {
    const distanceToShelter = getDistanceToShelter(grid);

    const { goal } = Search.astar(grid.findAll("@"), {
      key: getRobotsKey,
      next: robots => getNextRobots(grid, robots),
      isGoal: robots => areAllSheltered(grid, robots),
      estimate: robots => getFarthestDistance(distanceToShelter, robots),
    });

    if (goal === undefined) {
      throw new Error("no instructions shelter every robot");
    }

    return goal.distance;
  });

  return Numbers.product(fewestByRegion);
}

function getShelterOptions(grid: Grid): ShelterOption[][] {
  const shelters = grid.findAll("S");

  return grid.findAll("@").map(robot => {
    const distances = grid.bfs(robot, { walls: ["#"] });
    return shelters.flatMap((shelter, index) => {
      const distance = distances.get(shelter.key);
      return distance === undefined ? [] : [{ shelter: index, distance }];
    });
  });
}

function getShelterAssignments(
  options: ShelterOption[][],
  picked: ShelterOption[] = [],
): ShelterOption[][] {
  const robot = picked.length;
  if (robot === options.length) {
    return [picked];
  }

  const assignments: ShelterOption[][] = [];

  for (const option of options[robot]) {
    const isTaken = picked.some(({ shelter }) => shelter === option.shelter);
    if (!isTaken) {
      assignments.push(...getShelterAssignments(options, [...picked, option]));
    }
  }

  return assignments;
}

function getTotalDistance(assignment: ShelterOption[]): number {
  return Collections.sumBy(assignment, ({ distance }) => distance);
}

function getRobotsKey(robots: Point[]): string {
  return robots.map(robot => robot.key).join(" ");
}

function getNextRobots(grid: Grid, robots: Point[]): Point[][] {
  const directions = [Point.UP, Point.RIGHT, Point.DOWN, Point.LEFT];

  const nextRobots: Point[][] = [];

  for (const direction of directions) {
    nextRobots.push(
      robots.map(robot => {
        const nextPosition = robot.add(direction);
        if (grid.get(nextPosition) !== "#") {
          return nextPosition;
        }
        return robot;
      }),
    );
  }

  return nextRobots;
}

function areAllSheltered(grid: Grid, robots: Point[]): boolean {
  return robots.every(robot => grid.get(robot) === "S");
}

function getDistanceToShelter(grid: Grid): Map<string, number> {
  const distanceToShelter = new Map<string, number>();
  for (const shelter of grid.findAll("S")) {
    for (const [tile, distance] of grid.bfs(shelter, { walls: ["#"] })) {
      const known = distanceToShelter.get(tile) ?? Infinity;
      distanceToShelter.set(tile, Math.min(known, distance));
    }
  }
  return distanceToShelter;
}

function getFarthestDistance(
  distanceToShelter: Map<string, number>,
  robots: Point[],
): number {
  return Collections.maxOf(robots, robot => distanceToShelter.get(robot.key)!);
}
