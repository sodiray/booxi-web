import type { TRPCRouter } from '@/api/router'
import { createTRPCClient, httpBatchLink } from '@trpc/client'

// Pass AppRouter as generic here. 👇 This lets the `trpc` object know
// what procedures are available on the server and their input/output types.
export const trpc = createTRPCClient<TRPCRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:8690/api/trpc'
    })
  ]
})
