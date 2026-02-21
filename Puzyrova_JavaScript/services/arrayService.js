function processArray(input, divisor) {
    if(!input?.trim()) {
        return "Error: the input cant be empty";
    }

    const numbers = input.split(/\s+/).map(Number).filter(num => !Number.isNaN(num));

    if (numbers.length === 0) {
        return "Error: there are no valid numbers in the input";
    }

    const result = numbers.filter(num => num % divisor === 0);

    return result.length
        ? `Elements divisible by ${divisor} : ${result.join(", ")}`
        : `No elements divisible by ${divisor}`;
}

module.exports = {processArray};