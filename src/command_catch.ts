import type { State } from "./state.js";

export async function commandCatch(state: State, pokemon: string) {
  if (!pokemon) {
    console.log("Please specify a pokemon to catch.");
    return;
  }

  try {
    const pokemonData = await state.pokeapi.fetchPokemon(pokemon);

    console.log(`Throwing a Pokeball at ${pokemon}...`);
    const catchChance = calculateCatchChance(pokemonData.base_experience);
    const randomValue = Math.random();

    if (randomValue > catchChance) {
      console.log(`${pokemon} was caught!`);
      console.log("You may now inspect it with the inspect command.");
      state.caughtPokemon[pokemon] = pokemonData;
    } else {
      console.log(`${pokemon} escaped!`);
    }
  } catch (err) {
    console.log(`Failed to catch ${pokemon}: ${(err as Error).message}`);
  }
}

export function getExperienceDivisor(base_experience: number): number {
  if (base_experience < 100) {
    return 120;
  } else if (base_experience < 200) {
    return 240;
  } else if (base_experience < 300) {
    return 360;
  } else if (base_experience < 400) {
    return 480;
  } else if (base_experience < 500) {
    return 600;
  } else {
    return 720;
  }
}

export function calculateCatchChance(base_experience: number) {
  const divisor = getExperienceDivisor(base_experience);
  const catchChance = base_experience / divisor;
  return Math.min(catchChance, 0.95);
}
