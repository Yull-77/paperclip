const ANALYSIS_HISTORY_KEY = "@binary-intelligence/analysis-history/v1";

function isPlainObject(value) {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isValidHistoryEntry(entry) {
  return (
    isPlainObject(entry) &&
    typeof entry.id === "string" &&
    entry.id.trim().length > 0 &&
    typeof entry.createdAt === "string" &&
    entry.createdAt.length > 0
  );
}

function createAnalysisHistoryStorage(keyValueStore) {
  if (!keyValueStore) {
    throw new Error("Analysis history storage requires a key-value adapter.");
  }

  async function list() {
    const rawValue = await keyValueStore.getItem(ANALYSIS_HISTORY_KEY);
    if (!rawValue) return [];

    let parsed;
    try {
      parsed = JSON.parse(rawValue);
    } catch {
      await keyValueStore.removeItem(ANALYSIS_HISTORY_KEY);
      return [];
    }

    if (
      !isPlainObject(parsed) ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.entries) ||
      !parsed.entries.every(isValidHistoryEntry)
    ) {
      await keyValueStore.removeItem(ANALYSIS_HISTORY_KEY);
      return [];
    }

    return parsed.entries;
  }

  async function append(entry) {
    if (!isValidHistoryEntry(entry)) {
      throw new Error("An analysis history entry requires a non-empty id and createdAt value.");
    }

    const entries = await list();
    if (entries.some((existing) => existing.id === entry.id)) {
      throw new Error("An analysis history entry with this id already exists.");
    }

    const nextEntries = entries.concat([entry]);
    await keyValueStore.setItem(
      ANALYSIS_HISTORY_KEY,
      JSON.stringify({ version: 1, entries: nextEntries })
    );
    return nextEntries;
  }

  async function remove(id) {
    if (typeof id !== "string" || !id) return list();
    const entries = await list();
    const nextEntries = entries.filter((entry) => entry.id !== id);
    await keyValueStore.setItem(
      ANALYSIS_HISTORY_KEY,
      JSON.stringify({ version: 1, entries: nextEntries })
    );
    return nextEntries;
  }

  async function clear() {
    await keyValueStore.removeItem(ANALYSIS_HISTORY_KEY);
  }

  return { list, append, remove, clear };
}

module.exports = {
  ANALYSIS_HISTORY_KEY,
  createAnalysisHistoryStorage,
  isValidHistoryEntry,
};
