const test = require("node:test");
const assert = require("node:assert/strict");
const {
  ACTIVE_SLOT_KEY,
  SLOT_KEYS,
  DATA_URI_PREFIX,
  createScreenshotBase64Storage,
  getBase64ByteLength,
} = require("./screenshotBase64StorageCore");

function createHarness() {
  const values = new Map();
  let clock = 1000;
  let failSetKey = null;
  let failRemoveKey = null;
  const keyValueStore = {
    async getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    async setItem(key, value) {
      if (failSetKey === key) {
        failSetKey = null;
        throw new Error("simulated set failure: " + key);
      }
      values.set(key, value);
    },
    async removeItem(key) {
      if (failRemoveKey === key) {
        failRemoveKey = null;
        throw new Error("simulated remove failure: " + key);
      }
      values.delete(key);
    },
  };
  return {
    values,
    storage: createScreenshotBase64Storage({ keyValueStore, now: () => clock++ }),
    failSet(key) { failSetKey = key; },
    failRemove(key) { failRemoveKey = key; },
  };
}

const asset = (base64, fileName = "chart.heic") => ({
  base64, fileName, mimeType: "image/heic", width: 1200, height: 800,
});

test("computes decoded Base64 byte lengths", () => {
  assert.equal(getBase64ByteLength("aGVsbG8="), 5);
  assert.equal(getBase64ByteLength("YWJj"), 3);
  assert.throws(() => getBase64ByteLength("not base64!"), /valid JPEG Base64/);
});

test("saves a JPEG data URI and restores it from local storage", async () => {
  const h = createHarness();
  const saved = await h.storage.saveScreenshot(asset("aGVsbG8="));
  assert.equal(saved.uri, DATA_URI_PREFIX + "aGVsbG8=");
  assert.equal(saved.mimeType, "image/jpeg");
  assert.equal(saved.originalMimeType, "image/heic");
  assert.equal(saved.originalFileName, "chart.heic");
  assert.equal(saved.fileName, "chart-1000.jpg");
  assert.equal(saved.width, 1200);
  assert.equal(saved.height, 800);
  assert.equal(saved.fileSize, 5);
  assert.equal(h.values.get(ACTIVE_SLOT_KEY), "a");
  assert.deepEqual(await h.storage.loadSavedScreenshot(), saved);
});

test("replacement activates the verified new slot before clearing the old slot", async () => {
  const h = createHarness();
  const first = await h.storage.saveScreenshot(asset("aGVsbG8=", "first.png"));
  const second = await h.storage.saveScreenshot(asset("d29ybGQ=", "second.png"));
  assert.equal(h.values.get(ACTIVE_SLOT_KEY), "b");
  assert.equal(h.values.has(SLOT_KEYS.a), false);
  assert.equal(h.values.has(SLOT_KEYS.b), true);
  assert.notEqual(first.uri, second.uri);
  assert.equal((await h.storage.loadSavedScreenshot()).uri, DATA_URI_PREFIX + "d29ybGQ=");
});

test("failed staging-slot write preserves the previous active screenshot", async () => {
  const h = createHarness();
  const first = await h.storage.saveScreenshot(asset("aGVsbG8="));
  h.failSet(SLOT_KEYS.b);
  await assert.rejects(h.storage.saveScreenshot(asset("d29ybGQ=")), /simulated set failure/);
  assert.equal(h.values.get(ACTIVE_SLOT_KEY), "a");
  assert.equal((await h.storage.loadSavedScreenshot()).uri, first.uri);
});

test("failed active-pointer switch rolls back and preserves the previous screenshot", async () => {
  const h = createHarness();
  const first = await h.storage.saveScreenshot(asset("aGVsbG8="));
  h.failSet(ACTIVE_SLOT_KEY);
  await assert.rejects(h.storage.saveScreenshot(asset("d29ybGQ=")), /simulated set failure/);
  assert.equal(h.values.get(ACTIVE_SLOT_KEY), "a");
  assert.equal(h.values.has(SLOT_KEYS.b), false);
  assert.equal((await h.storage.loadSavedScreenshot()).uri, first.uri);
});

test("invalid or missing Base64 is rejected before any write", async () => {
  const h = createHarness();
  await assert.rejects(h.storage.saveScreenshot({ base64: null }), /valid JPEG Base64/);
  await assert.rejects(h.storage.saveScreenshot({ base64: "broken" }), /valid JPEG Base64/);
  assert.equal(h.values.size, 0);
});

test("an invalid active record is not exposed as a restored screenshot", async () => {
  const h = createHarness();
  h.values.set(ACTIVE_SLOT_KEY, "a");
  h.values.set(SLOT_KEYS.a, JSON.stringify({ version: 1, base64: "broken" }));
  assert.equal(await h.storage.loadSavedScreenshot(), null);
});

test("clear removes the active pointer and both screenshot slots", async () => {
  const h = createHarness();
  await h.storage.saveScreenshot(asset("aGVsbG8="));
  const result = await h.storage.removeSavedScreenshot();
  assert.deepEqual(result, { recordRemoved: true, dataCleared: true });
  assert.equal(h.values.has(ACTIVE_SLOT_KEY), false);
  assert.equal(h.values.has(SLOT_KEYS.a), false);
  assert.equal(h.values.has(SLOT_KEYS.b), false);
  assert.equal(await h.storage.loadSavedScreenshot(), null);
});

test("reports when active reference is removed but local data cleanup fails", async () => {
  const h = createHarness();
  await h.storage.saveScreenshot(asset("aGVsbG8="));
  h.failRemove(SLOT_KEYS.a);
  const result = await h.storage.removeSavedScreenshot();
  assert.deepEqual(result, { recordRemoved: true, dataCleared: false });
  assert.equal(h.values.has(ACTIVE_SLOT_KEY), false);
  assert.equal(h.values.has(SLOT_KEYS.a), true);
  assert.equal(await h.storage.loadSavedScreenshot(), null);
});
