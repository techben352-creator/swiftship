import path from "path"
import { defineConfig } from "prisma/config"
import { config } from "dotenv"

config()

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL!,
  },
  migrations: {
    seed: "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts", // 👈 added
  },
})