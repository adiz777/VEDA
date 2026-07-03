/**
 * Shared error types for VEDA.
 */

import type { AppError } from './types/index.js';

/** Base application error class */
export class VedaError extends Error {
  public readonly code: string;
  public readonly details?: Record<string, unknown>;

  constructor(code: string, message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = 'VedaError';
    this.code = code;
    this.details = details;
  }

  /** Convert to standard AppError shape */
  toAppError(): AppError {
    return {
      code: this.code,
      message: this.message,
      details: this.details,
      stack: this.stack,
    };
  }
}

/** Error for module not found */
export class ModuleNotFoundError extends VedaError {
  constructor(moduleName: string) {
    super('MODULE_NOT_FOUND', `Module "${moduleName}" not found`, { moduleName });
    this.name = 'ModuleNotFoundError';
  }
}

/** Error for invalid configuration */
export class ConfigurationError extends VedaError {
  constructor(message: string, details?: Record<string, unknown>) {
    super('CONFIGURATION_ERROR', message, details);
    this.name = 'ConfigurationError';
  }
}

/** Error for database operations */
export class DatabaseError extends VedaError {
  constructor(message: string, details?: Record<string, unknown>) {
    super('DATABASE_ERROR', message, details);
    this.name = 'DatabaseError';
  }
}

/** Error for validation failures */
export class ValidationError extends VedaError {
  constructor(message: string, details?: Record<string, unknown>) {
    super('VALIDATION_ERROR', message, details);
    this.name = 'ValidationError';
  }
}