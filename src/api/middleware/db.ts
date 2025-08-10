import { makeDatabase } from '@/backend/database'
import { context } from '../trpc'

export const dbMiddleware = context.middleware(opts => {
  const db = makeDatabase()
  // Return the database instance to the context
  return opts.next({
    ctx: {
      ...opts.ctx,
      db
    }
  })
})
