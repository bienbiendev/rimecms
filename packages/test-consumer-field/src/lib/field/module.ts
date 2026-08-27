import type { FieldHook } from 'rimecms/types';

// The panel never needs to run the server transform — same no-op-passthrough convention as
// rime's own link field's beforeRead hook (see fields/link/module.ts). beforeSave hooks are
// FieldHook, not FieldHookShared — that one's for beforeValidate specifically.
export const normalizeValue: FieldHook = async (value) => value;
