import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

dotenv.config({ override: true });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db_client = drizzle(pool, { schema });

export const testDbConnection = async () => {
  try {
    const client = await pool.connect();
    console.log("Postgresql connected successfully.");
    client.release();
  } catch (error) {
    console.error("Connection failed.", error);
    process.exit(1);
  }
};
