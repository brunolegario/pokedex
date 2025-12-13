import type { State } from "./state.js";

export async function commandMapForward(state: State) {
  if (state.nextLocationsURL === null) {
    console.log();
    console.log("you're on the last page");
    console.log();
    return;
  }

  try {
    const results = await state.pokeapi.fetchLocations(state.nextLocationsURL);

    state.nextLocationsURL = results.next;
    state.prevLocationsURL = results.previous;

    for (const res of results.results) {
      console.log(res.name);
    }
  } catch (err) {
    console.log(err);
  }
}

export async function commandMapBack(state: State) {
  if (state.prevLocationsURL === null) {
    console.log();
    console.log("you're on the first page");
    console.log();
    return;
  }

  try {
    const results = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    state.nextLocationsURL = results.next;
    state.prevLocationsURL = results.previous;

    for (const res of results.results) {
      console.log(res.name);
    }
  } catch (err) {
    console.log(err);
  }
}
