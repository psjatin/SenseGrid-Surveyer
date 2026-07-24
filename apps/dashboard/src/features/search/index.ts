/**
 * Command palette (⌘K) — an isolated feature module.
 *
 * The shell composes three things: wrap the console in {@link SearchProvider},
 * drop a {@link SearchTrigger} in the topbar, and render {@link CommandPalette}
 * once. Everything the palette shows flows through a {@link SearchSource}, so a
 * future API integration replaces only the source.
 */
export { SearchProvider, useSearch, type SearchProviderProps } from "./search-context.js";
export { CommandPalette } from "./command-palette.js";
export { SearchTrigger } from "./search-trigger.js";
export {
  navSearchSource,
  type SearchSource,
  type SearchResult,
  type SearchResultKind,
} from "./search-source.js";
