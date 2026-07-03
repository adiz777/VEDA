/**
 * Shared type definitions for VEDA.
 */

/** Application-wide unique identifier */
export type EntityId = string;

/** ISO 8601 timestamp string */
export type Timestamp = string;

/** Semantic version string (e.g., "0.1.0") */
export type SemVer = string;

/** Generic key-value metadata */
export type Metadata = Record<string, string | number | boolean | null>;

/** Application environment */
export type Environment = 'development' | 'production' | 'test';

/** Log severity level */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

/** Module lifecycle state */
export type ModuleState = 'initialized' | 'running' | 'stopped' | 'error';

/** Generic pagination parameters */
export interface PaginationParams {
  page: number;
  limit: number;
}

/** Generic paginated response */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/** Standard API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: AppError;
  timestamp: Timestamp;
}

/** Application error structure */
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  stack?: string;
}