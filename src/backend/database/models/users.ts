import * as tables from '@/backend/database/schema'
import * as t from '@/backend/model'
import { eq } from 'drizzle-orm'
import { DatabaseKit } from '../types'

export type UserRecord = typeof tables.users.$inferSelect

export const mappers = {
  toModel: (record: UserRecord): t.Only<t.User> => {
    return {
      ...record,
      id: record.id as t.Id<'user'>,
      roles: record.roles as t.UserRole[],
      state: record.state as t.UserState
    }
  },
  toRecord: (model: t.Only<t.User>): UserRecord => {
    return {
      ...model
    }
  }
}

export const users = ({ db }: DatabaseKit) => ({
  find: async ({ id }: { id: t.Id<'user'> }) => {
    const row = await db.query.users.findFirst({
      where: eq(tables.users.id, id)
    })
    if (!row) {
      throw new Error('User not found')
    }
    return mappers.toModel(row)
  },

  update: async (id: t.Id<'user'>, data: Partial<t.Only<t.User>>) => {
    const rows = await db
      .update(tables.users)
      .set(data)
      .where(eq(tables.users.id, id))
      .returning()
    if (rows.length === 0) {
      throw new Error('User not found')
    }
    return mappers.toModel(rows[0]!)
  },

  create: async (data: t.Only<t.User>) => {
    const rows = await db.insert(tables.users).values(data).returning()
    if (rows.length === 0) {
      throw new Error('User not created')
    }
    return mappers.toModel(rows[0]!)
  },

  list: async (): Promise<t.Only<t.User>[]> => {
    const rows = await db.select().from(tables.users)
    return rows.map(mappers.toModel)
  }
})
