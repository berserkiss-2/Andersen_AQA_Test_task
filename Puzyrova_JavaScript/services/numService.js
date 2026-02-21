function processNumber(input, numberThreshold) {
    if(!input?.trim()) {
        return "Error: the input cant be empty";
    }

    const num = Number(input);

    if(isNaN(num)) {
        return "Error: input must be a number";
    }

    return num > numberThreshold ? "Hello" : `The number is less or equal to ${numberThreshold}`;
}

module.exports = {processNumber};