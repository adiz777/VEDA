/**
 * Forge module type definitions.
 */

/** Supported export formats */
export type ExportFormat = 'pdf' | 'html' | 'md' | 'txt' | 'json';

/** Document template definition */
export interface DocumentTemplate {
  id: string;
  name: string;
  format: ExportFormat;
  content: string;
  variables: string[];
}

/** Document generator interface */
export interface Generator {
  readonly name: string;
  generate(template: DocumentTemplate, data: Record<string, unknown>): Promise<string>;
  getSupportedFormats(): ExportFormat[];
}