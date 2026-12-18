import { config } from "dotenv";
import { DataSource } from "typeorm";
import { getDataSourceOptions } from "./options";

config({ path: ".env.local" });

export default new DataSource({
  ...getDataSourceOptions(),
  migrations: ["src/db/migrations/*.ts"],
});