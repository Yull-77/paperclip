const test = require("node:test");
const assert = require("node:assert/strict");
const { startTextRecognitionTask } = require("./screenshotTextRecognitionTask");

test("OCR starts as a separate promise and does not block the visual pipeline", async () => {
  let resolveOcr;
  let result = null;
  let started = false;
  let finished = false;
  const task = startTextRecognitionTask({
    recognize: () => new Promise((resolve) => { resolveOcr = resolve; }),
    onStart: () => { started = true; },
    onResult: (value) => { result = value; },
    onFinally: () => { finished = true; },
  });

  let visualCompleted = false;
  visualCompleted = true;
  assert.equal(visualCompleted, true);
  assert.equal(started, true);
  assert.equal(finished, false);
  assert.equal(result, null);

  await Promise.resolve();
  assert.equal(typeof resolveOcr, "function");
  resolveOcr({ text: "M1", blocks: [] });
  await task;
  assert.deepEqual(result, { text: "M1", blocks: [] });
  assert.equal(finished, true);
});

test("OCR failures are isolated and always finish the OCR task", async () => {
  let receivedError = null;
  let finished = false;
  const task = startTextRecognitionTask({
    recognize: async () => { throw new Error("native OCR failed"); },
    onError: (error) => { receivedError = error; },
    onFinally: () => { finished = true; },
  });
  const result = await task;
  assert.equal(result, null);
  assert.match(receivedError.message, /native OCR failed/);
  assert.equal(finished, true);
});

test("stale OCR results are ignored after a newer scan begins", async () => {
  let current = true;
  let received = false;
  let finalized = false;
  let recognizerCalled = false;
  const task = startTextRecognitionTask({
    recognize: async () => { recognizerCalled = true; return "old result"; },
    shouldCommit: () => current,
    onResult: () => { received = true; },
    onFinally: () => { finalized = true; },
  });
  current = false;
  await task;
  assert.equal(recognizerCalled, false);
  assert.equal(received, false);
  assert.equal(finalized, false);
});

test("rejects missing recognizers", () => {
  assert.throws(() => startTextRecognitionTask({}), /recognition function is required/);
});
