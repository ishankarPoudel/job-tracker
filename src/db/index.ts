import "server-only";
import { DataSource } from "typeorm";
import { getDataSourceOptions } from "./options";

// A storage spot that survives hot reloads in development
const globalForDb = globalThis as unknown as { dataSource?: DataSource };

export async function getDb() {
  // 1. Create the connection object only if we don't have one yet
  if (!globalForDb.dataSource) {
    globalForDb.dataSource = new DataSource(getDataSourceOptions());
  }

  // 2. Connect to the database only if we aren't connected yet
  if (!globalForDb.dataSource.isInitialized) {
    await globalForDb.dataSource.initialize();
  }

  // 3. Hand the ready connection to whoever asked
  return globalForDb.dataSource;
}