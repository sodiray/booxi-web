import { config } from '@/backend/config'
import { ServerClient } from 'postmark'
import { createEmailClient } from './client'

export const makeEmail = (): EmailClient => {
  return createEmailClient(new ServerClient(config.postmark.token))
}

export type EmailClient = ReturnType<typeof createEmailClient>
