import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Names that must never be published. They live in an untracked file, one per line, so that the
 * public repository does not list them. Without the file only the phone prefix is checked.
 */
const file = join(process.cwd(), 'tests/withheld.local.txt');
const names = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];

export const withheld = new RegExp([...names, '\\+91[ -]?\\d{5}'].join('|'), 'i');
