function processName(input, targetName) {
    const name = input?.trim();

    if (!name) {
        return "Error: the name cant be empty";
    }

    return name.toLocaleLowerCase() === targetName.toLocaleLowerCase()
    ? `Hello, ${targetName}` : `There is no such name`;
}

module.exports = {processName};