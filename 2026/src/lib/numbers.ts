export const Numbers = {
  sum(numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
  },

  product(numbers: number[]): number {
    return numbers.reduce((a, b) => a * b, 1);
  },

  gcd(a: number, b: number): number {
    return b === 0 ? Math.abs(a) : Numbers.gcd(b, a % b);
  },

  lcm(a: number, b: number): number {
    return Math.abs(a * b) / Numbers.gcd(a, b);
  },

  mod(n: number, m: number): number {
    return ((n % m) + m) % m;
  },
};
