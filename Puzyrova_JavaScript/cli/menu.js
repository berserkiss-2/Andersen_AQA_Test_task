const { ask } = require('../utils/input');
const { processNumber } = require('../services/numService');
const { processName } = require('../services/nameService');
const { processArray } = require('../services/arrayService');
const { processBracket } = require('../services/bracketService');
const config = require('../config/config');

async function startMenu() {
    let exit = false;
    while(!exit) {
        console.log("\nChoose an option:");
        console.log("1.Check number");
        console.log("2.Check name");
        console.log("3.Filter array");
        console.log("4.Check bracket sequence");
        console.log("5.Exit\n");

        const choice = await ask("Enter choice: ");

        switch (choice.trim()) {
            case "1": {
                const input = await ask("Enter number: ");
                console.log(processNumber(input, config.numberThreshold));
                break;
            }
            case "2": {
                const input = await ask("Enter a name: ");
                console.log(processName(input, config.targetName));
                break;
            }
            case "3": {
                const input = await ask("Enter numbers separated by spaces: ");
                console.log(processArray(input, config.arrayDivisor));
                break;
            }
            case "4": {
                const input = await ask("Enter a bracket sequence: ");
                console.log(processBracket(input));
                break;
            }
            case "5": {
                console.log('Goodbye');
                exit = true;
                break;
            }
            default: {
                console.log('Invalid option. Try again.');
            }
        }
    }
}

module.exports = {startMenu};