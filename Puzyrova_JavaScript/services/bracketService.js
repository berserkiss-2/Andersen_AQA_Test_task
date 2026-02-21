function isCorrectSequence(sequence) {

    const stack = [];

    for(const char of sequence) {
        if(char === '(' || char === '[') {
            stack.push(char);
        }else if(char === ')' || char === ']') {
            if(stack.length === 0) return false;
            const last = stack.pop();
            if((char === ')' && last !== '(') || (char === ']' && last !== '[')) {
                return false;
            }
        }else {
            return "Error: invalid character in the sequence";
        }

    }

    return stack.length === 0;
}

function processBracket(input) {
    if(!input?.trim()) {
        return "Error: the input cant be empty";
    }

    return isCorrectSequence(input)
        ? "The bracket sequence is correct"
        : "The bracket sequence is not correct";
}
module.exports = {processBracket};