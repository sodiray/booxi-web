import { router } from './trpc'
import { find as findUser } from './users/find'
import { list as listUsers } from './users/list'

export const trpcRouter = router({
  users: {
    find: findUser,
    list: listUsers
  },
})

export type TRPCRouter = typeof trpcRouter
