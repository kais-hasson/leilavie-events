/** A color's code: three or six of 0-9 and a-f. The # may be left out. */
export const HEX_COLOR = /^\s*#?([0-9a-f]{3}|[0-9a-f]{6})\s*$/i;

/** The code as #rrggbb, or nothing when it is not a color. */
export function hexColor(text: string): string | undefined {
  const code = HEX_COLOR.exec(text)?.[1].toLowerCase();
  return code && `#${code.length === 3 ? code.replace(/./g, '$&$&') : code}`;
}
