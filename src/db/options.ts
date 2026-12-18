import "reflect-metadata";
import type { DataSourceOptions } from "typeorm";
import * as entities from "./entities"

export function getDataSourceOptions() {
  return {
    type: "postgres",
    url: process.env.DATABASE_URL,
    entities: Object.values(entities),
    synchronize: false,
  } satisfies DataSourceOptions;
}