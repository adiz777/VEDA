/**
 * Memory module type definitions.
 */

/** Database connection configuration */
export interface DatabaseConfig {
  path: string;
  readonly?: boolean;
  walMode?: boolean;
}

/** Generic repository interface for data access */
export interface Repository<T, ID> {
  findById(id: ID): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(entity: T): Promise<T>;
  update(id: ID, entity: Partial<T>): Promise<T>;
  delete(id: ID): Promise<boolean>;
}