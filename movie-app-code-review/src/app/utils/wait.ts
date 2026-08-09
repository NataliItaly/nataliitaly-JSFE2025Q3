// wait function review:
// - The parameter name `tShirtSize` is misleading; consider using `delayMs` or `timeout`.
// - Overall, the function correctly emulates server response delay using a Promise.
export function wait(tShirtSize: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, tShirtSize);
  });
}
