import { State } from "./state";

export async function commandExplore(state: State, area: string) {
  console.log(`Exploring ${area}...`);

  try {
    const results = await state.pokeapi.fetchLocation(area);

    const pokemonEncounters = results.pokemon_encounters;
    if (pokemonEncounters.length === 0) {
      console.log("No Pokémon encounters found in this area.");
      return;
    }

    console.log("Found Pokemon:");
    for (const encounter of pokemonEncounters) {
      console.log(`- ${encounter.pokemon.name}`);
    }
  } catch (err) {
    console.log(err);
  }
}
