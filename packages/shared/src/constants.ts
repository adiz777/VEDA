/**
 * Shared constants for VEDA.
 */

/** Application name */
export const APP_NAME = 'VEDA';

/** Current application version */
export const APP_VERSION = '0.1.0';

/** Default application port */
export const DEFAULT_PORT = 3000;

/** Default database file name */
export const DEFAULT_DB_NAME = 'veda.db';

/** Maximum pagination limit */
export const MAX_PAGINATION_LIMIT = 100;

/** Default pagination limit */
export const DEFAULT_PAGINATION_LIMIT = 20;

/** Supported file extensions for import */
export const SUPPORTED_IMPORT_EXTENSIONS = [
  '.md',
  '.txt',
  '.json',
  '.csv',
  '.html',
  '.pdf',
] as const;

/** Module names for dependency injection */
export const MODULE_NAMES = {
  CORE: 'core',
  MEMORY: 'memory',
  AI: 'ai',
  VISION: 'vision',
  FORGE: 'forge',
  CONNECTORS: 'connectors',
} as const;

/** Event bus event names */
export const EVENTS = {
  APP_START: 'app:start',
  APP_STOP: 'app:stop',
  APP_ERROR: 'app:error',
  MODULE_REGISTERED: 'module:registered',
  MODULE_UNREGISTERED: 'module:unregistered',
  DATA_IMPORTED: 'data:imported',
  DATA_DELETED: 'data:deleted',
  QUERY_EXECUTED: 'query:executed',
} as const;