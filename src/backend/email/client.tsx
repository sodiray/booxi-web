import { render } from '@react-email/render'
import { ServerClient } from 'postmark'
import { User } from '../model'
import { PlatformInviteEmail } from './emails/platform-invite'

export const createEmailClient = (client: ServerClient) => {
  return {
    sendProjectInviteEmail: async ({
      user,
      projectId,
      userEmail,
      hourlyRate,
      projectName
    }: {
      userEmail: string
      user: User
      projectId: string
      hourlyRate: number
      projectName: string
    }) => {
      const [firstName = '', lastName = ''] = user.name.split(' ')

      const email = (
        <PlatformInviteEmail
          baseUrl="unset"
          projectId={projectId}
          firstName={firstName}
          lastName={lastName}
          teamName={projectName ?? 'Platform'}
          hourlyRate={hourlyRate}
        />
      )

      const emailHtml = await render(email)
      const emailText = await render(email, {
        plainText: true
      })

      await client.sendEmail({
        From: `People Team at Handshake AI <people@unset.com>`,
        To: userEmail,
        Subject: `Congratulations, ${firstName} - You've been invited to work with ${projectName}`,
        TextBody: emailText,
        HtmlBody: emailHtml
      })
    }
  }
}
