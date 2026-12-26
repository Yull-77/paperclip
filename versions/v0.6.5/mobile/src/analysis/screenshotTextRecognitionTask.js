function startTextRecognitionTask(options) {
  if (!options || typeof options.recognize !== "function") {
    throw new TypeError("A text-recognition function is required.");
  }
  const shouldCommit = typeof options.shouldCommit === "function" ? options.shouldCommit : () => true;
  const onStart = typeof options.onStart === "function" ? options.onStart : () => {};
  const onResult = typeof options.onResult === "function" ? options.onResult : () => {};
  const onError = typeof options.onError === "function" ? options.onError : () => {};
  const onFinally = typeof options.onFinally === "function" ? options.onFinally : () => {};

  if (shouldCommit()) onStart();

  return Promise.resolve()
    .then(() => shouldCommit() ? options.recognize() : null)
    .then((result) => {
      if (result !== null && shouldCommit()) onResult(result);
      return result;
    })
    .catch((error) => {
      if (shouldCommit()) onError(error);
      return null;
    })
    .finally(() => {
      if (shouldCommit()) onFinally();
    });
}

module.exports = { startTextRecognitionTask };
