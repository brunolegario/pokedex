import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the next 20 locations on Pokemon World",
      callback: commandMapForward,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations on Pokemon World",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Displays the pokemon found in a certain area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catches a pokemon in a certain area",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects your caught pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays all the pokemon you have caught",
      callback: commandPokedex,
    },
  };
}
