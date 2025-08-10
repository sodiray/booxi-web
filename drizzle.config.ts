import { config } from '@/backend/config'
import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  out: './src/backend/database/migrations',
  schema: './src/backend/database/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: config.postgres.connectionString
  }
})
