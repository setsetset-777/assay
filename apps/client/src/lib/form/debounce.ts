export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  ms: number = 150,
) {
  let t: ReturnType<typeof setTimeout>;
  const debounced = (...args: A) => {
    clearTimeout(t);
    t = setTimeout(() => {
      fn(...args);
    }, ms);
  };
  debounced.cancel = () => clearTimeout(t);
  return debounced;
}
