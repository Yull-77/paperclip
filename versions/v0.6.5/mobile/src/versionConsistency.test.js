const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const mobileRoot = path.resolve(__dirname, "..");
const packageInfo = require(path.join(mobileRoot, "package.json"));
const expoConfig = require(path.join(mobileRoot, "app.json")).expo;
const appSource = fs.readFileSync(path.join(mobileRoot, "App.js"), "utf8");

test("package and Expo application versions stay synchronized", () => {
  assert.equal(expoConfig.version, packageInfo.version);
  assert.equal(expoConfig.ios.buildNumber, "28");
});

test("visible app version labels match the package version", () => {
  const visibleVersions = [...appSource.matchAll(/\bv\d+\.\d+\.\d+\b/g)].map(match => match[0]);
  assert.equal(visibleVersions.length, 2, "Expected the header badge and footer labels.");
  assert.ok(visibleVersions.every(version => version === `v${packageInfo.version}`));
});

test("OCR UI is rendered independently of the geometry scan card", () => {
  const sceneStart = appSource.indexOf("{chartImage && sceneScan ? (");
  const sceneEnd = appSource.indexOf("        ) : null}\n\n        {chartImage ? (", sceneStart);
  const ocrPanel = appSource.indexOf("Локальное OCR и текстовые метки");
  assert.ok(sceneStart >= 0, "Expected the independent scene scan card.");
  assert.ok(sceneEnd > sceneStart, "Expected the scene scan card to close before the OCR card.");
  assert.ok(ocrPanel > sceneEnd, "OCR panel must not be nested inside the scene scan card.");
});
