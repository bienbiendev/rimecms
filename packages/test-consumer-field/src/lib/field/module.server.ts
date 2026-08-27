import type { FieldHook } from 'rimecms/types';

/** Real implementation — resolved server-side via `$rime/modules` (see module.ts for the
 * client-side no-op). Prefixes the saved value so a test can tell this ran server-side
 * rather than the panel just echoing back whatever was typed. */
export const normalizeValue: FieldHook = async (value) => {
	if (typeof value !== 'string' || !value) return value;
	return `server:${value.trim()}`;
};
