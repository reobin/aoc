export function sum(numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}

export function product(numbers: number[]): number {
  return numbers.reduce((a, b) => a * b, 1);
}

export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}
