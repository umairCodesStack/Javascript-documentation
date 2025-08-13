export default function log(number) {
    if (number <= 0) {
        throw new Error("Logarithm is only defined for positive numbers.");
    }
    return Math.log(number);
}