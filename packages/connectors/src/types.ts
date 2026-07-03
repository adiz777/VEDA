/**
 * Connectors module type definitions.
 */

/** Connector configuration */
export interface ConnectorConfig {
  name: string;
  enabled: boolean;
  options?: Record<string, unknown>;
}

/** Result of a data import operation */
export interface ImportResult {
  source: string;
  itemsImported: number;
  itemsFailed: number;
  errors: string[];
  durationMs: number;
}

/** Connector interface - all connectors must implement this */
export interface Connector {
  readonly name: string;
  readonly config: ConnectorConfig;
  initialize(): Promise<void>;
  import(): Promise<ImportResult>;
  destroy(): Promise<void>;
}