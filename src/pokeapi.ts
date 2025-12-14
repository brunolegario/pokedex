import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number) {
    this.cache = new Cache(cacheInterval);
  }

  closeCache() {
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocation> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocation>(url);
    if (cached) return cached;

    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const locations: ShallowLocation = await response.json();
      this.cache.add(url, locations);

      return locations;
    } catch (err) {
      throw new Error(`Error fetching locations: ${(err as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const location: Location = await response.json();
      this.cache.add(url, location);

      return location;
    } catch (err) {
      throw new Error(
        `Error fetching location '${locationName}': ${(err as Error).message}`
      );
    }
  }

  async fetchPokemon(pokemon: string): Promise<Pokemon> {
    const uri = `${PokeAPI.baseURL}/pokemon/${pokemon}`;

    const cached = this.cache.get<Pokemon>(uri);
    if (cached) return cached;

    try {
      const response = await fetch(uri, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const pokeData: Pokemon = await response.json();
      this.cache.add(uri, pokeData);

      return pokeData;
    } catch (err) {
      throw new Error(
        `Error fetching pokemon '${pokemon}': ${(err as Error).message}`
      );
    }
  }
}

export type ShallowLocation = {
  count: number;
  next: string;
  previous: string;
  results: Resource[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: EncounterMethodRate[];
  location: Resource;
  names: Name[];
  pokemon_encounters: PokemonEncounter[];
};

type Resource = {
  name: string;
  url: string;
};

type Name = {
  name: string;
  language: Resource;
};

type EncounterMethodRate = {
  encounter_method: Resource;
  version_details: EncounterVersionDetails[];
};

type EncounterVersionDetails = {
  rate: number;
  version: Resource;
};

type PokemonEncounter = {
  pokemon: Resource;
  version_details: VersionEncounterDetail[];
};

type VersionEncounterDetail = {
  version: Resource;
  max_chance: number;
  encounter_details: Encounter[];
};

type Encounter = {
  min_level: number;
  max_level: number;
  condition_values: Resource[];
  chance: number;
  method: Resource;
};

export type Pokemon = {
  abilities: PokemonAbility[];
  base_experience: number;
  cries: PokemonCries;
  forms: Resource[];
  game_indices: GameIndex[];
  height: number;
  held_items: PokemonHeldItem[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: PokemonMove[];
  name: string;
  order: number;
  past_abilities: PokemonPastAbility[];
  past_types: PokemonPastType[];
  species: Resource;
  sprites: Record<string, any>;
  stats: PokemonStat[];
  types: PokemonType[];
  weight: number;
};

type PokemonAbility = {
  ability: Resource;
  is_hidden: boolean;
  slot: number;
};

type PokemonCries = {
  latest: string;
  legacy: string;
};

type GameIndex = {
  game_index: number;
  version: Resource;
};

type PokemonHeldItem = {
  item: Resource;
  version_details: PokemonHeldItemVersion[];
};

type PokemonHeldItemVersion = {
  rarity: number;
  version: Resource;
};

type PokemonMove = {
  move: Resource;
  version_group_details: PokemonMoveVersion[];
};

type PokemonMoveVersion = {
  move_learn_method: Resource;
  version_group: Resource;
  level_learned_at: number;
  order: number;
};

type PokemonPastAbility = {
  abilities: PokemonAbility[];
  generation: Resource;
};

type PokemonPastType = {
  generation: Resource;
  types: PokemonType[];
};

type PokemonType = {
  slot: number;
  type: Resource;
};

type PokemonStat = {
  base_stat: number;
  effort: number;
  stat: Resource;
};
