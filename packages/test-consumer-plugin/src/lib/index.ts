// Isomorphic entry — the only file a consumer imports. Addressed by export name, not path:
// resolves to plugin/module.ts (client build) or plugin/module.server.ts (server build) via
// the `$rime/modules` barrel — same pattern rimecms's own internal splits use (e.g.
// core/plugins/api-init/index.ts). Rewritten to the qualified
// `$rime/modules/@bienbien/rime-consumer-plugin/plugin` form by `rime generate-manifest` at
// prepack; never ships as the bare barrel.
export { consumerPlugin } from '$rime/modules';
