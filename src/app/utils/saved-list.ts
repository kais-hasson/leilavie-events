/** Reads a list saved as JSON in the site's texts; the built-in one if there is none to read. */
export function savedList<T>(
  json: string | undefined,
  valid: (item: T) => boolean,
  builtIn: readonly T[],
): readonly T[] {
  if (!json) {
    return builtIn;
  }
  try {
    const list: unknown = JSON.parse(json);
    return Array.isArray(list) ? list.filter((item) => item && valid(item)) : builtIn;
  } catch {
    return builtIn;
  }
}
