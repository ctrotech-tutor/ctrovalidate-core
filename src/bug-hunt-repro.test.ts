import { describe, it, expect } from "vitest"
import { numeric } from "../src/rules/numeric"
import { integer } from "../src/rules/integer"
import { decimal } from "../src/rules/decimal"
import { min } from "../src/rules/min"
import { max } from "../src/rules/max"
import { minLength } from "../src/rules/minLength"
import { maxLength } from "../src/rules/maxLength"
import { exactLength } from "../src/rules/exactLength"
import { between } from "../src/rules/between"
import { strongPassword } from "../src/rules/strongPassword"
import { email } from "../src/rules/email"

describe("bug hunt regression tests", () => {
  it("numeric: rejects non-finite and exotic numeric strings", () => {
    expect(numeric("Infinity")).toBe(false)
    expect(numeric("-Infinity")).toBe(false)
    expect(numeric("1e999")).toBe(false)
    expect(numeric("0x10")).toBe(false)
    expect(numeric("1_000")).toBe(false)
    expect(numeric(5)).toBe(true)
    expect(numeric("3.14")).toBe(true)
  })

  it("integer: still passes ordinary cases", () => {
    expect(integer("Infinity")).toBe(false)
    expect(integer("1.5")).toBe(false)
    expect(integer(1.0)).toBe(true)
    expect(integer(7)).toBe(true)
  })

  it("decimal: accepts .5 and 5. forms", () => {
    expect(decimal(".5")).toBe(true)
    expect(decimal("5.")).toBe(true)
    expect(decimal("5.5")).toBe(true)
    expect(decimal("5")).toBe(true)
  })

  it("min/max/length: numeric zero parameter must not read as missing", () => {
    expect(min(0, [0])).toBe(true)
    expect(min(5, [0])).toBe(true)
    expect(max(0, [0])).toBe(true)
    expect(minLength("abc", [0])).toBe(true)
    expect(maxLength("abc", [0])).toBe(false)
    expect(exactLength("", [0])).toBe(true)
  })

  it("between: length compare on strings, numeric compare on numbers", () => {
    expect(between("abc", [2, 5])).toBe(true)
    expect(between(0, [1, 10])).toBe(false)
    expect(between(5, [1, 10])).toBe(true)
  })

  it("strongPassword: allows common symbols beyond the restricted set", () => {
    expect(strongPassword("Passw0rd!")).toBe(true)
    expect(strongPassword("Pass-word1!")).toBe(true)
    expect(strongPassword("short1!")).toBe(false)
  })

  it("email: rejects double-dot and trailing-dot domains", () => {
    expect(email("a@b..com")).toBe(false)
    expect(email("a@b.com.")).toBe(false)
    expect(email("a@b.com")).toBe(true)
  })
})
