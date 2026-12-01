// YAML of the module format, written the one way: block mappings and sequences in the order the
// value holds its keys, a string plain only where no rule of the format's YAML reads it as anything
// else, and in JSON's double quotes otherwise, which YAML 1.2 reads as the same string. So the same
// value is always the same bytes, and module-kit reads back the value written.

/** A value the writer takes: what JSON holds, but null, and no empty mapping or sequence. */
export type Yaml = string | number | boolean | readonly Yaml[] | { readonly [key: string]: Yaml };

// A plain string must not begin with a digit or with one of + - . ~ < =, nor be one of these words
// in any case; this pattern takes far less than YAML allows, so nothing it lets through is read as
// a number, a key, a comment, a flow collection or an alias.
const PLAIN = /^[A-Za-z][A-Za-z0-9 _/,.;'()?!-]*$/;
const WORDS = new Set(["y", "n", "yes", "no", "on", "off", "true", "false", "null"]);

// Whether the format's YAML refuses a character even in quotes: one outside YAML's printable set,
// a surrogate standing alone, or a noncharacter. A text of a module holds none of them.
function refused(code: number): boolean {
  if (code === 0x09 || code === 0x0a || code === 0x0d || code === 0x85) return false;
  if (code < 0x20 || (code >= 0x7f && code < 0xa0)) return true;
  if (code >= 0xd800 && code <= 0xdfff) return true;
  return (code >= 0xfdd0 && code <= 0xfdef) || (code & 0xfffe) === 0xfffe;
}

/** A string as YAML: plain when it can be, quoted otherwise. */
export function scalar(value: string): string {
  for (const ch of value)
    if (refused(ch.codePointAt(0)!))
      throw new Error(`yaml: ${JSON.stringify(value)} holds a character the module format refuses`);
  if (PLAIN.test(value) && !value.endsWith(" ") && !WORDS.has(value.toLowerCase())) return value;
  return JSON.stringify(value);
}

function atom(value: Yaml): string | undefined {
  if (typeof value === "string") return scalar(value);
  if (typeof value === "number") {
    if (!Number.isSafeInteger(value)) throw new Error(`yaml: ${value} is no safe integer`);
    return String(value);
  }
  if (typeof value === "boolean") return String(value);
  return undefined;
}

function lines(value: Yaml, indent: string): string[] {
  if (Array.isArray(value)) {
    if (value.length === 0) throw new Error("yaml: an empty sequence is never written");
    return value.flatMap((item: Yaml) => {
      const one = atom(item);
      if (one !== undefined) return [`${indent}- ${one}`];
      const [first, ...rest] = lines(item, `${indent}  `);
      return [`${indent}- ${first!.slice(indent.length + 2)}`, ...rest];
    });
  }
  const entries = Object.entries(value as { readonly [key: string]: Yaml });
  if (entries.length === 0) throw new Error("yaml: an empty mapping is never written");
  return entries.flatMap(([key, item]) => {
    const one = atom(item);
    if (one !== undefined) return [`${indent}${scalar(key)}: ${one}`];
    return [`${indent}${scalar(key)}:`, ...lines(item, `${indent}  `)];
  });
}

/** A document: the comment's lines, each after "# ", then the value, a mapping, and a final LF. */
export function document(value: { readonly [key: string]: Yaml }, comment: readonly string[] = []) {
  const head = comment.map((line) => (line === "" ? "#" : `# ${line}`));
  return `${[...head, ...lines(value, "")].join("\n")}\n`;
}
