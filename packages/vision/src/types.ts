/**
 * Vision module type definitions.
 */

/** Chart configuration */
export interface ChartConfig {
  type: 'bar' | 'line' | 'pie' | 'scatter' | 'graph';
  title?: string;
  width?: number;
  height?: number;
  data: unknown[];
  options?: Record<string, unknown>;
}

/** Visualization component interface */
export interface VisualizationComponent {
  render(config: ChartConfig): string;
  destroy(): void;
}