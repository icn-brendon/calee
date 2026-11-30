import type { HassEntity } from "../store/types.js";

export function presencePeople(states: Record<string, HassEntity>) {
  return Object.entries(states)
    .filter(([id]) => id.startsWith("person."))
    .map(([id, entity]) => ({
      id,
      name: String(entity.attributes.friendly_name || id.slice("person.".length).replaceAll("_", " ")),
      state: entity.state,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
