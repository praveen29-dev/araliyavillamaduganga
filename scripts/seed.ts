import "dotenv/config";
import { config } from "dotenv";
import { randomUUID } from "node:crypto";
import { hash } from "bcryptjs";
import { Pool } from "pg";

config({ path: ".env.local", override: true });

const connectionString =
  process.env.DATABASE_URL ?? process.env.DIRECT_URL ?? "";
if (!connectionString) {
  throw new Error("DATABASE_URL or DIRECT_URL required");
}

const pool = new Pool({ connectionString });

async function main() {
  const email = "aaa@bbb.com";
  const plainPassword = "123456";
  const hashedPassword = await hash(plainPassword, 10);

  await pool.query(
    `INSERT INTO "users" ("id", "email", "password", "role", "is_active", "updatedAt")
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT ("email") DO UPDATE SET
       "password" = EXCLUDED."password",
       "role" = EXCLUDED."role",
       "is_active" = EXCLUDED."is_active",
       "updatedAt" = NOW()`,
    [randomUUID(), email, hashedPassword, "admin", true]
  );

  console.log("Seed done: admin user", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => pool.end());
