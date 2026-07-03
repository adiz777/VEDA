/**
 * Application lifecycle manager.
 * Orchestrates module registration, startup, and shutdown.
 */

import { EventBus } from './event-bus.js';
import type { Module, ModuleConfig } from './types.js';
import { EVENTS, ModuleNotFoundError, ConfigurationError } from '@veda/shared';

/**
 * Main application class that manages module lifecycle.
 * All modules register here and communicate through the event bus.
 */
export class Application {
  private modules: Map<string, Module> = new Map();
  private readonly eventBus: EventBus;
  private started = false;

  constructor() {
    this.eventBus = new EventBus();
  }

  /** Get the shared event bus instance */
  getEventBus(): EventBus {
    return this.eventBus;
  }

  /** Register a module with the application */
  async register(module: Module): Promise<void> {
    const name = module.config.name;

    if (this.modules.has(name)) {
      throw new ConfigurationError(`Module "${name}" is already registered`);
    }

    // Validate dependencies are registered
    for (const dep of module.config.dependencies) {
      if (!this.modules.has(dep)) {
        throw new ConfigurationError(
          `Module "${name}" depends on "${dep}" which is not registered`,
        );
      }
    }

    this.modules.set(name, module);
    await module.initialize();
    await this.eventBus.emit(EVENTS.MODULE_REGISTERED, { name });
  }

  /** Unregister a module */
  async unregister(name: string): Promise<void> {
    const module = this.modules.get(name);
    if (!module) {
      throw new ModuleNotFoundError(name);
    }

    if (module.state === 'running') {
      await module.stop();
    }

    await module.destroy();
    this.modules.delete(name);
    await this.eventBus.emit(EVENTS.MODULE_UNREGISTERED, { name });
  }

  /** Start all registered modules */
  async start(): Promise<void> {
    if (this.started) {
      throw new ConfigurationError('Application is already started');
    }

    for (const [name, module] of this.modules) {
      await module.start();
    }

    this.started = true;
    await this.eventBus.emit(EVENTS.APP_START);
  }

  /** Stop all registered modules */
  async stop(): Promise<void> {
    if (!this.started) return;

    for (const [name, module] of this.modules) {
      if (module.state === 'running') {
        await module.stop();
      }
    }

    this.started = false;
    this.eventBus.clear();
    await this.eventBus.emit(EVENTS.APP_STOP);
  }

  /** Get a registered module by name */
  getModule(name: string): Module | undefined {
    return this.modules.get(name);
  }

  /** Check if application is running */
  isRunning(): boolean {
    return this.started;
  }
}