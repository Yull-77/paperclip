const test = require("node:test");
const assert = require("node:assert/strict");
const {
  ANALYSIS_HISTORY_KEY,
  createAnalysisHistoryStorage,
} = require("./analysisHistoryStorageCore");

function createMemoryStore() {
  const values = new Map();
  return {
    values,
    async getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    async setItem(key, value) {
      values.set(key, value);
    },
    async removeItem(key) {
      values.delete(key);
    },
  };
}

test("analysis history starts empty and persists versioned local entries", async () => {
  const store = createMemoryStore();
  const history = createAnalysisHistoryStorage(store);
  const entry = {
    id: "analysis-1",
    createdAt: "2026-12-26T12:00:00.000Z",
    payload: { status: "not_analyzed" },
  };

  assert.deepEqual(await history.list(), []);
  assert.deepEqual(await history.append(entry), [entry]);

  const raw = JSON.parse(store.values.get(ANALYSIS_HISTORY_KEY));
  assert.equal(raw.version, 1);
  assert.deepEqual(raw.entries, [entry]);
  assert.deepEqual(await history.list(), [entry]);
});

test("analysis history rejects missing identifiers and duplicate ids", async () => {
  const store = createMemoryStore();
  const history = createAnalysisHistoryStorage(store);

  await assert.rejects(history.append({ createdAt: "2026-12-26T12:00:00.000Z" }));
  await history.append({ id: "analysis-1", createdAt: "2026-12-26T12:00:00.000Z" });
  await assert.rejects(
    history.append({ id: "analysis-1", createdAt: "2026-12-26T12:01:00.000Z" }),
    /already exists/
  );
});

test("analysis history supports removing one entry and clearing all entries", async () => {
  const store = createMemoryStore();
  const history = createAnalysisHistoryStorage(store);
  await history.append({ id: "a", createdAt: "2026-12-26T12:00:00.000Z" });
  await history.append({ id: "b", createdAt: "2026-12-26T12:01:00.000Z" });

  assert.deepEqual(await history.remove("a"), [
    { id: "b", createdAt: "2026-12-26T12:01:00.000Z" },
  ]);
  await history.clear();
  assert.deepEqual(await history.list(), []);
});

test("malformed history data is cleared rather than reused", async () => {
  const store = createMemoryStore();
  const history = createAnalysisHistoryStorage(store);
  await store.setItem(ANALYSIS_HISTORY_KEY, "{not-json");

  assert.deepEqual(await history.list(), []);
  assert.equal(store.values.has(ANALYSIS_HISTORY_KEY), false);
});
