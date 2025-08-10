import { config } from '@/backend/config'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { memo } from 'radash'
import { createDatabaseClient } from './client'
import { logger } from './logger'
import * as schema from './schema'

export const makeDatabase = memo((): Database => {
  const client = postgres(config.postgres.connectionString, {
    onclose: () => console.log('closing postgres connection')
  })
  const db = drizzle(client, {
    schema,
    logger: config.debug.queries ? logger : undefined
  })
  return createDatabaseClient({ pg: client, db })
})

export type Database = ReturnType<typeof createDatabaseClient>
