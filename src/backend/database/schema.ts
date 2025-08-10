import * as t from '@/backend/model'
import { relations } from 'drizzle-orm'
import * as pg from 'drizzle-orm/pg-core'
import { customType } from 'drizzle-orm/pg-core'

export const schema = pg.pgSchema('main')

//
//  UTILITIES
//

const id = <TModel extends t.Model>(name: string) =>
  pg.text(name).primaryKey().$type<t.Id<TModel>>()

const fk = <TModel extends t.Model>(name: string, column: () => pg.PgColumn) =>
  pg.text(name).$type<t.Id<TModel>>().references(column)

// Old way (causes string escaped values instead of actual json):
//    const json = <TType>(name: string) => pg.json(name).$type<TType>()
// New way (https://github.com/drizzle-team/drizzle-orm/pull/666#issuecomment-1809339114):
const json = <TData>(name: string) =>
  customType<{ data: TData; driverData: TData }>({
    dataType() {
      return 'json'
    },
    toDriver(val: TData): TData {
      return val
    },
    fromDriver(value): TData {
      if (typeof value === 'string') {
        try {
          return JSON.parse(value) as TData
        } catch {}
      }
      return value as TData
    }
  })(name)

/**
 * NOTE: We never use enums in the db. Using this
 * function will get a text column with typing
 * on the Typescript side.
 */
const enumm = <TEnum extends string>(name: string) =>
  pg.text(name).$type<TEnum>()

const string = <TType extends string = string>(name: string) =>
  pg.text(name).$type<TType>()

//
//  TABLES
//

export const users = schema.table('users', {
  // Primary Key
  id: id<'user'>('id'),

  // User Data
  email: pg.text('email').notNull(),
  name: pg.text('name').notNull(),
  roles: json<t.UserRole[]>('roles').notNull(),
  state: string<t.UserState>('state').notNull(),

  // Authentication (from UserWithAuthentication)
  _passwordHash: pg.text('password_hash'),
  _passwordReset: json<{
    requestedAt: number
    code: string
  } | null>('password_reset'),

  // Timestamps
  createdAt: pg.timestamp('created_at').notNull().defaultNow(),
  updatedAt: pg.timestamp('updated_at').notNull().defaultNow()
})
