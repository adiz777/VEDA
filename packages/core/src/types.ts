/**
 * Core module type definitions.
 */

import type { ModuleState } from '@veda/shared';

/** Module configuration interface */
export interface ModuleConfig {
  name: string;
  version: string;
  enabled: boolean;
  dependencies: string[];
}

/** Module lifecycle interface */
export interface Module {
  readonly config: ModuleConfig;
  readonly state: ModuleState;

  initialize(): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
  destroy(): Promise<void>;
}