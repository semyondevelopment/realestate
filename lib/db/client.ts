import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
const sql = url ? neon(url) : null;

export const db = sql ? drizzle(sql, { schema }) : (null as never);
export const hasDb = !!sql;
export { schema };
