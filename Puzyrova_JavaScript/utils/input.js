const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function ask(question) {
    const rl = readline.createInterface({ input, output });

    const answer = await rl.question(question);
    rl.close();

    return answer;
}

module.exports = {ask};