import { trpc } from '@/api/trpc'
import { Database } from '@/backend/database'
import * as t from '@/backend/model'
import { z } from 'zod'
import { middleware } from '../middleware'
const input = z.object({
  userId: z.string().transform(id => id as t.Id<'user'>)
})

export const endpoint = async ({
  userId,
  db
}: {
  userId: t.Id<'user'>
  db: Database
}) => {
  const user = await db.users.find({
    id: userId
  })

  return {
    user
  }
}

export const find = trpc
  .use(middleware.db)
  .input(input)
  .mutation(async ({ ctx, input }) => {
    return await endpoint({
      db: ctx.db,
      userId: input.userId
    })
  })
