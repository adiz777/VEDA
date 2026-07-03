/**
 * AI module type definitions.
 */

/** LLM provider configuration */
export interface ModelConfig {
  name: string;
  path?: string;
  contextLength: number;
  temperature: number;
}

/** LLM provider interface */
export interface LLMProvider {
  readonly name: string;
  initialize(config: ModelConfig): Promise<void>;
  generate(prompt: string, options?: Partial<ModelConfig>): Promise<InferenceResult>;
  destroy(): Promise<void>;
}

/** Result of a model inference */
export interface InferenceResult {
  text: string;
  tokensUsed: number;
  durationMs: number;
  model: string;
}