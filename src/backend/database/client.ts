import { users } from './models/users'
import { DatabaseKit } from './types'

const models = (database: DatabaseKit) => ({
  users: users(database),
})

export const createDatabaseClient = (kit: DatabaseKit) => ({
  ...models(kit),
  transaction: async (
    callback: (tx: ReturnType<typeof models>) => Promise<void>
  ) => {
    await kit.db.transaction(tx => callback(models({ ...kit, db: tx })))
  }
})
