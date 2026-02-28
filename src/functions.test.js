import {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray
} from "./functions.js";

test("capitalizes first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
});

test("reverses string", () => {
    expect(reverseString("hello")).toBe("olleh");
});

test("adds numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
});

test("subtracts numbers", () => {
    expect(calculator.subtract(5, 3)).toBe(2);
});

test("divides numbers", () => {
    expect(calculator.divide(6, 3)).toBe(2);
});

test("multiplies numbers", () => {
    expect(calculator.multiply(4, 3)).toBe(12);
});

test("shifts letters", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
});

test("wraps from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("preserves case", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("preserves punctuation", () => {
    expect(caesarCipher("Hello, World!", 3))
        .toBe("Khoor, Zruog!");
});

test("analyzes array correctly", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
});