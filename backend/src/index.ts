/**
 * @veda/backend
 *
 * VEDA backend server entry point.
 * Initializes the application and starts the server.
 */

import { Application } from '@veda/core';

async function main(): Promise<void> {
  const app = new Application();

  // Register shutdown handler
  const shutdown = async () => {
    console.log('Shutting down VEDA backend...');
    await app.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  // Start the application
  await app.start();
  console.log('VEDA backend started successfully');
  console.log(`Modules registered: ${app.isRunning()}`);
}

main().catch((error) => {
  console.error('Failed to start VEDA backend:', error);
  process.exit(1);
});