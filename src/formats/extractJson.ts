import JSON5 from 'json5';

export interface JsonRepairInfo {
  repaired: boolean;
  fixCount: number;
  firstCommand?: string;
}

export interface ExtractedBlock {
  raw: string;
  data: unknown;
  repair: JsonRepairInfo;
  error?: string;
}

const MATH_N_COMMANDS = [
  'neq', 'ne', 'nabla', 'notin', 'not', 'nu', 'natural', 'neg', 'nexists', 'nless', 'ngtr',
  'nleq', 'ngeq', 'nsubseteq', 'nsupseteq', 'nsim', 'ncong', 'nparallel', 'nmid', 'newline',
  'nolimits', 'normalsize', 'norm', 'ni', 'nwarrow', 'nearrow', 'nvdash', 'nvDash', 'nVdash',
];

function isHexDigit(ch: string | undefined): boolean {
  return !!ch && /^[0-9a-fA-F]$/.test(ch);
}

function isAsciiLetter(ch: string | undefined): boolean {
  return !!ch && /^[a-zA-Z]$/.test(ch);
}

/**
 * Repairs common AI mistake where single backslashes for LaTeX commands
 * (e.g. "$\frac{1}{2}$", "\times", "\sqrt{2}") are emitted inside JSON strings.
 */
export function repairLatexEscapes(input: string): { text: string; info: JsonRepairInfo } {
  let out = '';
  let i = 0;
  let inString = false;
  let quote = '';
  let inMath = false;
  let fixCount = 0;
  let firstCommand: string | undefined;

  const hasDoubledLatex = /\\\\[a-zA-Z]+/.test(input);
  let definiteFixes = 0;
  const markFix = (cmd: string, isDefinite = true) => {
    fixCount += 1;
    if (isDefinite) definiteFixes += 1;
    if (!firstCommand) firstCommand = cmd;
  };

  while (i < input.length) {
    const ch = input[i];

    if (!inString) {
      if (ch === '"' || ch === "'") {
        inString = true;
        quote = ch;
        inMath = false;
      }
      out += ch;
      i += 1;
      continue;
    }

    // Inside string literal
    if (ch === quote) {
      inString = false;
      quote = '';
      inMath = false;
      out += ch;
      i += 1;
      continue;
    }

    if (ch === '$') {
      inMath = !inMath;
      out += ch;
      i += 1;
      continue;
    }

    if (ch === '\\') {
      const next = input[i + 1];
      if (next === undefined) {
        out += '\\\\';
        markFix('\\');
        i += 1;
        continue;
      }

      // Already valid JSON escape sequences we must preserve
      if (next === '"' || next === "'" || next === '\\' || next === '/' || next === '\n' || next === '\r') {
        out += ch + next;
        i += 2;
        continue;
      }

      // \uXXXX is valid unicode escape; otherwise it's LaTeX (\underline, \uparrow...)
      if (next === 'u') {
        const hex = input.slice(i + 2, i + 6);
        if (hex.length === 4 && [...hex].every(isHexDigit)) {
          out += input.slice(i, i + 6);
          i += 6;
          continue;
        }
        out += '\\\\u';
        markFix('\\u' + (input.slice(i + 2).match(/^[a-zA-Z]*/)?.[0] ?? ''));
        i += 2;
        continue;
      }

      // \b or \f followed by letter -> almost certainly LaTeX (\frac, \beta, \forall, \binom)
      if ((next === 'b' || next === 'f') && isAsciiLetter(input[i + 2])) {
        const cmd = '\\' + (input.slice(i + 1).match(/^[a-zA-Z]+/)?.[0] ?? next);
        out += '\\\\' + next;
        markFix(cmd, true);
        i += 2;
        continue;
      }

      // \r or \t followed by letter inside math -> LaTeX (\right, \times, \theta, \text)
      if ((next === 'r' || next === 't') && isAsciiLetter(input[i + 2]) && inMath && !hasDoubledLatex) {
        const cmd = '\\' + (input.slice(i + 1).match(/^[a-zA-Z]+/)?.[0] ?? next);
        out += '\\\\' + next;
        markFix(cmd, false);
        i += 2;
        continue;
      }

      // \n followed by known LaTeX command inside math -> \neq, \nabla, \notin...
      if (next === 'n' && inMath && !hasDoubledLatex) {
        const rest = input.slice(i + 1);
        const matchCmd = MATH_N_COMMANDS.find(
          (cmd) => rest.startsWith(cmd) && !isAsciiLetter(rest[cmd.length])
        );
        if (matchCmd) {
          out += '\\\\n';
          markFix('\\' + matchCmd, false);
          i += 2;
          continue;
        }
      }

      // Valid \n, \r, \t, \b, \f not matching LaTeX rules above
      if (next === 'n' || next === 'r' || next === 't' || next === 'b' || next === 'f') {
        out += ch + next;
        i += 2;
        continue;
      }

      // Any other escape (\c, \s, \d, \{, \}, \,, \$, etc.) is invalid JSON -> double backslash
      const cmd = '\\' + (input.slice(i + 1).match(/^[a-zA-Z]+/)?.[0] ?? next);
      out += '\\\\' + next;
      markFix(cmd, true);
      i += 2;
      continue;
    }

    out += ch;
    i += 1;
  }

  // If the text already used proper doubled LaTeX and had no definite fixes, leave original untouched
  if (hasDoubledLatex && definiteFixes === 0) {
    return { text: input, info: { repaired: false, fixCount: 0 } };
  }

  return {
    text: out,
    info: {
      repaired: fixCount > 0,
      fixCount,
      firstCommand,
    },
  };
}

function tryParseJsonOrJson5(raw: string): { ok: true; data: unknown } | { ok: false; error: string } {
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch (e1) {
    try {
      return { ok: true, data: JSON5.parse(raw) };
    } catch {
      return { ok: false, error: e1 instanceof Error ? e1.message : 'Invalid JSON' };
    }
  }
}

function findOutermostJson(text: string): string | null {
  const start = text.indexOf('{');
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let quote = '';
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (ch === '\\') {
        i += 1;
        continue;
      }
      if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = true;
      quote = ch;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  const end = text.lastIndexOf('}');
  if (end > start) return text.slice(start, end + 1);
  return null;
}

export function extractJsonBlocks(input: string): ExtractedBlock[] {
  const normalized = input.replace(/\r\n/g, '\n').normalize('NFC').trim();
  if (!normalized) return [];

  const fenceRegex = /```(?:json|json5)?\s*\n([\s\S]*?)```/gi;
  const rawChunks: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = fenceRegex.exec(normalized)) !== null) {
    const body = match[1].trim();
    if (body) rawChunks.push(body);
  }

  if (rawChunks.length === 0) {
    const obj = findOutermostJson(normalized);
    if (obj) rawChunks.push(obj);
    else rawChunks.push(normalized);
  }

  return rawChunks.map((raw) => {
    const repaired = repairLatexEscapes(raw);
    if (repaired.info.repaired) {
      const parsedRepaired = tryParseJsonOrJson5(repaired.text);
      if (parsedRepaired.ok) {
        return {
          raw,
          data: parsedRepaired.data,
          repair: repaired.info,
        };
      }
    }
    const parsedOrig = tryParseJsonOrJson5(raw);
    if (parsedOrig.ok) {
      return {
        raw,
        data: parsedOrig.data,
        repair: { repaired: false, fixCount: 0 },
      };
    }
    return {
      raw,
      data: null,
      repair: { repaired: false, fixCount: 0 },
      error: parsedOrig.error,
    };
  });
}
