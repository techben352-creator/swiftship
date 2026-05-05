import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

// ─────────────────────────────────────────────
// This creates ONE database connection that the
// whole app shares. We never create multiple
// connections — that would slow everything down.
// ─────────────────────────────────────────────

const connectionString = process.env.DATABASE_URL!

const adapter = new PrismaPg({ connectionString })

// This pattern prevents creating too many connections
// in development when Next.js hot-reloads your code.
// (explained in the lesson below)

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma
}
