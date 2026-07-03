/**
 * Event bus for inter-module communication.
 * Provides a publish/subscribe mechanism for decoupled module interaction.
 */

import { EVENTS } from '@veda/shared';

type EventHandler = (payload: unknown) => void | Promise<void>;

/**
 * Lightweight event bus for module communication.
 * All inter-module communication should go through this bus.
 */
export class EventBus {
  private handlers: Map<string, Set<EventHandler>> = new Map();

  /** Subscribe to an event */
  on(event: string, handler: EventHandler): void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
  }

  /** Unsubscribe from an event */
  off(event: string, handler: EventHandler): void {
    this.handlers.get(event)?.delete(handler);
  }

  /** Emit an event to all subscribers */
  async emit(event: string, payload?: unknown): Promise<void> {
    const handlers = this.handlers.get(event);
    if (!handlers) return;

    const promises: Promise<void>[] = [];
    for (const handler of handlers) {
      const result = handler(payload);
      if (result instanceof Promise) {
        promises.push(result);
      }
    }
    await Promise.all(promises);
  }

  /** Remove all event handlers */
  clear(): void {
    this.handlers.clear();
  }

  /** Get count of handlers for an event */
  handlerCount(event: string): number {
    return this.handlers.get(event)?.size ?? 0;
  }
}