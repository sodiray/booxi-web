import { initTRPC } from '@trpc/server'

export type Context = {
  user?: {
    id: string
    isAdmin: boolean
  }
}

/**
 * Initialization of tRPC backend
 * Should be done only once per backend!
 */
const t = initTRPC.create()

/**
 * Export reusable router and procedure helpers
 * that can be used throughout the router
 */
export const router = t.router
export const trpc = t.procedure
export const context = initTRPC.context<Context>().create()
