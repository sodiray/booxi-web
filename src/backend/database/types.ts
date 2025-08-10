import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import type { Sql } from 'postgres'
import * as schema from './schema'

export type DatabaseKit = {
  pg: Sql<{}>
  db: PostgresJsDatabase<typeof schema>
}
