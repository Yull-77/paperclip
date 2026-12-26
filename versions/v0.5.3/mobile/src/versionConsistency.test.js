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
  assert.equal(expoConfig.ios.buildNumber, "19");
});

test("visible app version labels match the package version", () => {
  const visibleVersions = [...appSource.matchAll(/\bv\d+\.\d+\.\d+\b/g)].map(match => match[0]);
  assert.equal(visibleVersions.length, 2, "Expected the header badge and footer labels.");
  assert.ok(visibleVersions.every(version => version === `v${packageInfo.version}`));
});
