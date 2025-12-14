import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State) {
  state.readline.prompt();

  state.readline.on("line", async (line) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      state.readline.prompt();
      return;
    }

    const commandName = words[0];
    const area = words[1];
    const cmd = state.commands[commandName];

    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`
      );
      state.readline.prompt();
      return;
    }

    try {
      await cmd.callback(state, area);
    } catch (err) {
      console.log((err as Error).message);
    }

    state.readline.prompt();
  });
}
