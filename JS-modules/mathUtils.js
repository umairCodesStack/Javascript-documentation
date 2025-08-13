export function add(a, b) {
    return a + b;
}
export function subtract(a, b) {
    return a - b;
}
export function multiply(a, b) {
    return a * b;
}
export function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}
export function square(a) {
    return a * a;
}
export function squareRoot(a) {
    if (a < 0) {
        throw new Error("Cannot compute the square root of a negative number.");
    }
    return Math.sqrt(a);
}
export function power(base, exponent) {
    return Math.pow(base, exponent);
}   