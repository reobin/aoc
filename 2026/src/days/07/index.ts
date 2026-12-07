// https://adventofcode.com/2026/day/7

import { Parse } from "@/lib/parse";
import { Point } from "@/lib/point";

type LocationId = string;

type Expression =
  | { kind: "point"; point: Point }
  | { kind: "offset"; from: LocationId; delta: Point }
  | { kind: "midpoint"; first: LocationId; second: LocationId };

type Equation = {
  terms: Map<LocationId, number>;
  constant: Point;
};

export function part1(input: string): string {
  const point = resolveLocation("SHOVEL", parseExpressions(input), new Set());
  if (!point) throw new Error("could not resolve location: SHOVEL");
  return `${point.x},${point.y}`;
}

export function part2(input: string): string {
  let equations = buildEquations(parseExpressions(input));
  while (true) {
    for (const { terms, constant } of equations) {
      const coefficient = terms.get("X");
      if (terms.size === 1 && coefficient !== undefined) {
        return `${constant.x / coefficient},${constant.y / coefficient}`;
      }
    }

    const id = findEliminationCandidate(equations, "X");
    if (!id) {
      throw new Error(
        `could not resolve location: X (${equations.length} equations remain)`,
      );
    }

    equations = eliminateId(equations, id);
  }
}

function buildEquations(
  expressions: ReadonlyMap<LocationId, Expression[]>,
): Equation[] {
  const equations: Equation[] = [];

  for (const [id, rules] of expressions) {
    for (const rule of rules) {
      const equation: Equation = {
        terms: new Map([[id, 1]]),
        constant: new Point(0, 0),
      };

      switch (rule.kind) {
        case "point":
          equation.constant = rule.point;
          break;
        case "offset":
          equation.constant = rule.delta;
          subtractTerm(equation.terms, rule.from);
          break;
        case "midpoint":
          equation.terms.set(id, 2);
          subtractTerm(equation.terms, rule.first);
          subtractTerm(equation.terms, rule.second);
          break;
      }

      equations.push(equation);
    }
  }

  return equations;
}

function findEliminationCandidate(
  equations: Equation[],
  target: LocationId,
): LocationId | undefined {
  const counts = new Map<LocationId, number>();

  for (const { terms } of equations) {
    for (const id of terms.keys()) {
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }

  for (const [id, count] of counts) {
    if (id !== target && count >= 2) return id;
  }
  return undefined;
}

function eliminateId(equations: Equation[], id: LocationId): Equation[] {
  const containingId = equations.filter(({ terms }) => terms.has(id));
  const reference =
    containingId.find(({ terms }) => Math.abs(terms.get(id) ?? 0) === 1) ??
    containingId[0];
  if (!reference) throw new Error(`missing equation for location: ${id}`);

  return equations
    .filter(equation => equation !== reference)
    .map(equation => eliminateFromEquation(equation, reference, id));
}

function eliminateFromEquation(
  equation: Equation,
  reference: Equation,
  id: LocationId,
): Equation {
  const referenceMultiplier = equation.terms.get(id);
  if (referenceMultiplier === undefined) return equation;

  const equationMultiplier = reference.terms.get(id);
  if (equationMultiplier === undefined) {
    throw new Error(`missing reference coefficient for location: ${id}`);
  }

  const terms = new Map<LocationId, number>();
  for (const [id, coefficient] of equation.terms) {
    terms.set(id, coefficient * equationMultiplier);
  }
  for (const [id, coefficient] of reference.terms) {
    const difference = (terms.get(id) ?? 0) - coefficient * referenceMultiplier;
    if (difference === 0) {
      terms.delete(id);
    } else {
      terms.set(id, difference);
    }
  }

  const constant = new Point(
    equation.constant.x * equationMultiplier -
      reference.constant.x * referenceMultiplier,
    equation.constant.y * equationMultiplier -
      reference.constant.y * referenceMultiplier,
  );
  return { terms, constant };
}

function subtractTerm(terms: Map<LocationId, number>, id: LocationId) {
  const coefficient = (terms.get(id) ?? 0) - 1;
  if (coefficient === 0) {
    terms.delete(id);
  } else {
    terms.set(id, coefficient);
  }
}

function resolveLocation(
  id: LocationId,
  expressions: ReadonlyMap<LocationId, Expression[]>,
  activeExpressions: Set<Expression>,
): Point | null {
  const candidates = expressions.get(id) ?? [];
  for (const candidate of candidates.toReversed()) {
    if (activeExpressions.has(candidate)) continue;

    activeExpressions.add(candidate);
    const point = evaluateExpression(candidate, expressions, activeExpressions);
    activeExpressions.delete(candidate);
    if (point) return point;
  }
  return null;
}

function evaluateExpression(
  expression: Expression,
  expressions: ReadonlyMap<LocationId, Expression[]>,
  activeExpressions: Set<Expression>,
): Point | null {
  switch (expression.kind) {
    case "point":
      return expression.point;
    case "offset": {
      const from = resolveLocation(
        expression.from,
        expressions,
        activeExpressions,
      );
      return from ? from.add(expression.delta) : null;
    }
    case "midpoint": {
      const first = resolveLocation(
        expression.first,
        expressions,
        activeExpressions,
      );
      if (!first) return null;

      const second = resolveLocation(
        expression.second,
        expressions,
        activeExpressions,
      );
      return second ? first.midpoint(second) : null;
    }
  }
}

function parseExpressions(input: string): Map<LocationId, Expression[]> {
  const expressions = new Map<LocationId, Expression[]>();

  for (const line of Parse.lines(input)) {
    const absolute = line.match(/^([A-Z]+) is at ([+-]?\d+),([+-]?\d+)$/);
    if (absolute) {
      const [, id, x, y] = absolute;
      addExpression(expressions, id, {
        kind: "point",
        point: new Point(Number(x), Number(y)),
      });
      continue;
    }

    const offset = line.match(
      /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/,
    );
    if (offset) {
      const [, id, x, y, from] = offset;
      addExpression(expressions, id, {
        kind: "offset",
        from,
        delta: new Point(Number(x), Number(y)),
      });
      continue;
    }

    const midpoint = line.match(/^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/);
    if (midpoint) {
      const [, id, first, second] = midpoint;
      addExpression(expressions, id, { kind: "midpoint", first, second });
      continue;
    }

    throw new Error(`invalid location rule: ${line}`);
  }

  return expressions;
}

function addExpression(
  expressions: Map<LocationId, Expression[]>,
  id: LocationId,
  expression: Expression,
) {
  const existing = expressions.get(id);
  if (existing) {
    existing.push(expression);
  } else {
    expressions.set(id, [expression]);
  }
}
