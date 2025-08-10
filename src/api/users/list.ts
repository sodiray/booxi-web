import { trpc } from '@/api/trpc'
import { Database } from '@/backend/database'
import { z } from 'zod'
import { middleware } from '../middleware'

const input = z.object({
  userId: z.string()
})

export const endpoint = async ({
  userId,
  db
}: {
  userId: string
  db: Database
}) => {
  const users = await db.users.list()

  return {
    users
  }
}

export const list = trpc
  .use(middleware.db)
  .input(input)
  .mutation(async ({ ctx, input }) => {
    return await endpoint({
      db: ctx.db,
      userId: input.userId
    })
  })
