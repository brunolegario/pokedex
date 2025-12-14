import { State } from "./state";

export async function commandInspect(state: State, pokemon: string) {
  if (!pokemon) {
    console.log("Please specify a pokemon to inspect.");
    return;
  }

  const caught = state.caughtPokemon[pokemon];
  if (!caught) {
    console.log(`you have not caught that pokemon`);
    return;
  }

  console.log();
  console.log(`Name: ${pokemon}`);
  console.log(`Height: ${caught.height}`);
  console.log(`Weight: ${caught.weight}`);
  console.log(`Stats:`);
  for (const stat of caught.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }
  console.log(`Types:`);
  for (const typeInfo of caught.types) {
    console.log(`  -${typeInfo.type.name}`);
  }
  console.log();
}
