const test = require("node:test");
const assert = require("node:assert/strict");
const { createScreenshotStorage } = require("./screenshotStorageCore");
const { STORAGE_KEY, APP_STORAGE_DIRECTORY } = require("./screenshotStorageUtils");

function createHarness() {
  const values = new Map();
  const files = new Map();
  const sourceFiles = new Map([
    ["file:///picker/first.png", 1200],
    ["file:///picker/second.jpg", 2400],
    ["file:///outside/keep.png", 400],
  ]);
  const directoryUri = "file:///private/documents/" + APP_STORAGE_DIRECTORY;
  let clock = 1000;
  let random = 0.1;
  let failNextMetadataWrite = false;

  const keyValueStore = {
    async getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    async setItem(key, value) {
      if (failNextMetadataWrite) {
        failNextMetadataWrite = false;
        throw new Error("simulated metadata write failure");
      }
      values.set(key, value);
    },
    async removeItem(key) {
      values.delete(key);
    },
  };

  const fileStore = {
    getDirectoryUri: () => directoryUri,
    async ensureDirectory() {},
    async copy(sourceUri, fileName) {
      if (!sourceFiles.has(sourceUri)) {
        throw new Error("source file is missing");
      }
      const uri = directoryUri + "/" + fileName;
      files.set(uri, { size: sourceFiles.get(sourceUri) });
      return { uri, size: sourceFiles.get(sourceUri) };
    },
    async exists(uri) {
      return files.has(uri) || sourceFiles.has(uri);
    },
    async delete(uri) {
      files.delete(uri);
    },
  };

  return {
    storage: createScreenshotStorage({
      keyValueStore,
      fileStore,
      now: () => clock++,
      random: () => {
        random += 0.01;
        return random;
      },
    }),
    values,
    files,
    failMetadataWrite() {
      failNextMetadataWrite = true;
    },
    directoryUri,
    sourceFiles,
  };
}

test("saves a screenshot into app-managed storage and restores its metadata", async () => {
  const h = createHarness();
  const saved = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "chart.png",
    mimeType: "image/png",
    width: 1200,
    height: 800,
    fileSize: 1200,
  });

  assert.equal(saved.version, 1);
  assert.equal(saved.storage, "app-documents");
  assert.equal(saved.fileName, "chart.png");
  assert.equal(h.files.has(saved.uri), true);
  assert.deepEqual(await h.storage.loadSavedScreenshot(), saved);
});

test("replacement commits the new screenshot before removing the old managed file", async () => {
  const h = createHarness();
  const first = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "first.png",
    mimeType: "image/png",
  });

  const second = await h.storage.saveScreenshot({
    uri: "file:///picker/second.jpg",
    fileName: "second.jpg",
    mimeType: "image/jpeg",
  });

  assert.notEqual(first.uri, second.uri);
  assert.equal(h.files.has(first.uri), false);
  assert.equal(h.files.has(second.uri), true);
  assert.equal((await h.storage.loadSavedScreenshot()).uri, second.uri);
});

test("failed metadata write deletes the new copy and preserves the previous screenshot", async () => {
  const h = createHarness();
  const first = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "first.png",
  });
  h.failMetadataWrite();

  await assert.rejects(
    h.storage.saveScreenshot({
      uri: "file:///picker/second.jpg",
      fileName: "second.jpg",
    }),
    /simulated metadata write failure/
  );

  assert.equal(h.files.has(first.uri), true);
  assert.equal((await h.storage.loadSavedScreenshot()).uri, first.uri);
  assert.equal(h.files.size, 1);
});

test("load removes a stale metadata record when its managed file is missing", async () => {
  const h = createHarness();
  const saved = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "first.png",
  });
  h.files.delete(saved.uri);

  assert.equal(await h.storage.loadSavedScreenshot(), null);
  assert.equal(h.values.has(STORAGE_KEY), false);
});

test("rejects unsupported picker URI schemes before copying", async () => {
  const h = createHarness();
  await assert.rejects(
    h.storage.saveScreenshot({ uri: "content://picker/image/1" }),
    /supported local file URI/
  );
  assert.equal(h.files.size, 0);
  assert.equal(h.values.has(STORAGE_KEY), false);
});

test("clear removes the saved reference and only deletes files inside the managed folder", async () => {
  const h = createHarness();
  const saved = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "first.png",
  });
  const outsideRecord = {
    version: 1,
    uri: "file:///outside/keep.png",
    savedAt: "2026-12-26T00:00:00.000Z",
  };

  await h.values.set(STORAGE_KEY, JSON.stringify(outsideRecord));
  const result = await h.storage.removeSavedScreenshot();

  assert.deepEqual(result, { recordRemoved: true, fileDeleted: true });
  assert.equal(h.values.has(STORAGE_KEY), false);
  assert.equal(h.sourceFiles.has("file:///outside/keep.png"), true);
  assert.equal(h.files.has(saved.uri), true);
});

test("clear removes both the saved reference and its managed file", async () => {
  const h = createHarness();
  const saved = await h.storage.saveScreenshot({
    uri: "file:///picker/first.png",
    fileName: "first.png",
  });

  const result = await h.storage.removeSavedScreenshot();

  assert.deepEqual(result, { recordRemoved: true, fileDeleted: true });
  assert.equal(h.values.has(STORAGE_KEY), false);
  assert.equal(h.files.has(saved.uri), false);
  assert.equal(await h.storage.loadSavedScreenshot(), null);
});
