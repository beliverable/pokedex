import { createInterface } from "readline";
import { getCommands } from "./commands.js";
export function startREPL() {
    //create interface
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "pokedex > ",
    });
    //call prompt
    rl.prompt();
    rl.on("line", async (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const commandName = words[0];
        console.log(`Your command was: ${commandName}`);
        const commands = getCommands();
        const cmd = commands[commandName];
        if (!cmd) {
            console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`);
            rl.prompt();
            return;
        }
        try {
            cmd.callback(commands);
        }
        catch (e) {
            console.log(e);
        }
        rl.prompt();
    });
}
export function cleanInput(input) {
    return input
        .toLowerCase()
        .trim()
        .split(" ")
        .filter((word) => word !== "");
}
