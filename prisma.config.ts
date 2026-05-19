import path from "path"
import { defineConfig } from "prisma/config"
import { config } from "dotenv"

// Only load .env in development
// Vercel injects env vars automatically in production
if (process.env.NODE_ENV !== "production") {
  config()
}

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL!,
  },

})