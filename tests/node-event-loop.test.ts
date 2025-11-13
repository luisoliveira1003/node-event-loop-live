import { describe, it, expect } from "vitest";
import { doubleAfter } from "../src/async-patterns";
import { isPrime } from "../src/io-vs-cpu";

describe("Node.js e Event Loop - exemplos principais", () => {
  it("doubleAfter deve dobrar o valor após um delay", async () => {
    const result = await doubleAfter(10, 4);
    expect(result).toBe(8);
  });

  it("isPrime identifica primos corretamente", () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(4)).toBe(false);
    expect(isPrime(17)).toBe(true);
    expect(isPrime(18)).toBe(false);
  });
});
