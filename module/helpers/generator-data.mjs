export const GENERATOR_DATA_PATHS = {
  tropes: "systems/procedural-unofficial/data/tropes.json",
  secondTalents: "systems/procedural-unofficial/data/second-talents.json",
  qualities: "systems/procedural-unofficial/data/qualities.json",
  quirks: "systems/procedural-unofficial/data/quirks.json",
  bstories: "systems/procedural-unofficial/data/bstories.json",
  hq: "systems/procedural-unofficial/data/hq.json",
  agencyNames: "systems/procedural-unofficial/data/agency-names.json",
  deskItems: "systems/procedural-unofficial/data/desk-items.json",
  drama: "systems/procedural-unofficial/data/drama.json",
  directors: "systems/procedural-unofficial/data/directors.json"
};

let cachedGeneratorData = null;

export async function loadGeneratorData() {
  if (cachedGeneratorData) return cachedGeneratorData;
  try {
    const entries = await Promise.all(
      Object.entries(GENERATOR_DATA_PATHS).map(async ([key, path]) => {
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Failed to fetch "${path}" (${response.status} ${response.statusText})`);
        return [key, await response.json()];
      })
    );
    cachedGeneratorData = Object.fromEntries(entries);
    return cachedGeneratorData;
  } catch (err) {
    console.error("PROCEDURAL | Failed to load character generator data", err);
    ui.notifications?.error("PROCEDURAL! failed to load character generator data. Check the console for details.");
    throw err;
  }
}
