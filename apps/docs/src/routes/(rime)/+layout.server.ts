import type { ServerLoadEvent } from '@sveltejs/kit';
import { registerTranslation } from 'rimecms/server';

export const ssr = false;

export const load = async ({ locals }: ServerLoadEvent) => {
  const { user, rime } = locals;
  const translations = await registerTranslation(rime.config.raw.panel.language);
  return { user, translations };
};
