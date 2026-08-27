import type { Handle } from '@sveltejs/kit';

/** Set on every GET response — proves a plugin's `handler` (composed into the app's
 * SvelteKit hooks chain) actually runs, without needing a dedicated route for it. */
export const handler: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  if (event.request.method === 'GET') {
    response.headers.set('x-consumer-plugin', 'active');
  }
  return response;
};
