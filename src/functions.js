// Capitalize
export function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Reverse String
export function reverseString(string) {
    return string.split("").reverse().join("");
}

// Calculator
export const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b,
};

// Caesar Cipher
export function caesarCipher(str, shift) {
    return str
        .split("")
        .map(char => shiftChar(char, shift))
        .join("");
}

function shiftChar(char, shift) {
    const isUpper = char >= "A" && char <= "Z";
    const isLower = char >= "a" && char <= "z";

    if (!isUpper && !isLower) return char;

    const base = isUpper ? 65 : 97;
    const charCode = char.charCodeAt(0) - base;
    const shifted = (charCode + shift) % 26;

    return String.fromCharCode(shifted + base);
}

// Analyze Array
export function analyzeArray(arr) {
    const average =
        arr.reduce((sum, num) => sum + num, 0) / arr.length;

    return {
        average,
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    };
}