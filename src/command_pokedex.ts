import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  const caughtPokemon = Object.keys(state.caughtPokemon);

  if (caughtPokemon.length === 0) {
    console.log("You haven't caught any Pokémon yet.");
    return;
  }

  console.log("Your Pokedex:");
  for (const pokemonName of caughtPokemon) {
    console.log(` - ${pokemonName}`);
  }
}
