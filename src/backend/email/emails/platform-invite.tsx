import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text
} from '@react-email/components'

export const PlatformInviteEmail = ({
  firstName,
  lastName,
  teamName,
  projectId,
  hourlyRate,
  baseUrl
}: {
  firstName: string
  lastName: string
  teamName: string
  projectId: string
  hourlyRate: number
  baseUrl: string
}) => {
  const previewText = `Get started working with ${teamName}!`

  const inviteLink = `${baseUrl}/fellow/project/${projectId}`

  return (
    <Html>
      <Head>
        <style>
          {`
            @font-face {
              font-family: 'Noi Grotesk';
              src: url('https://ai.joinhandshake.com/fonts/noi-grotesk/NoiGrotesk-Regular.otf') format('opentype');
              font-weight: normal;
              font-style: normal;
            }
            @font-face {
              font-family: 'Noi Grotesk';
              src: url('https://ai.joinhandshake.com/fonts/noi-grotesk/NoiGrotesk-Medium.otf') format('opentype');
              font-weight: 500;
              font-style: normal;
            }
          `}
        </style>
      </Head>
      <Preview>{previewText}</Preview>
      <Body
        style={{
          margin: 'auto',
          padding: '0 8px',
          fontFamily: '"Noi Grotesk", sans-serif',
          backgroundColor: '#FCFCFD'
        }}
      >
        <Container
          style={{
            margin: '40px auto',
            maxWidth: '465px',
            border: '1px solid #eaeaea',
            borderRadius: '4px',
            padding: '20px',
            backgroundColor: '#FFF'
          }}
        >
          <Section style={{ marginTop: '32px' }}>
            <Img
              src="https://ai.joinhandshake.com/assets/images/handshake_logo_neon.png"
              width={30}
              height={30}
              alt="Handshake AI Logo"
              style={{ margin: '0 auto' }}
            />
          </Section>
          <Heading
            style={{
              margin: '30px 0',
              padding: 0,
              textAlign: 'center',
              fontSize: '24px',
              fontWeight: 'normal',
              color: 'black'
            }}
          >
            Get started working with <strong>{teamName}</strong>
          </Heading>
          <Text
            style={{ fontSize: '15px', lineHeight: '24px', color: 'black' }}
          >
            Hi {firstName},
          </Text>
          <Text
            style={{ fontSize: '15px', lineHeight: '24px', color: 'black' }}
          >
            Great news! You've been invited to work with the{' '}
            <strong>{teamName}</strong> team. You will earn{' '}
            <strong>${hourlyRate} per hour.</strong> Get started now by
            accepting our project invite below.
            <br />
            We can't wait to advance the state of the art in AI together!
          </Text>
          <Section style={{ margin: '12px 0', textAlign: 'center' }}>
            <Button
              style={{
                backgroundColor: '#000',
                color: 'white',
                padding: '12px 20px',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: '500',
                textDecoration: 'none'
              }}
              href={inviteLink}
            >
              Review offer
            </Button>
          </Section>
          <Text
            style={{ fontSize: '14px', lineHeight: '24px', color: 'black' }}
          >
            or copy and paste this URL into your browser:{' '}
            <Link
              href={inviteLink}
              className="truncate text-blue-600 no-underline"
            >
              {inviteLink}
            </Link>
          </Text>
          <Hr
            style={{
              margin: '26px 0',
              width: '100%',
              border: '1px solid #eaeaea'
            }}
          />
          <Text
            style={{ fontSize: '12px', lineHeight: '20px', color: '#666666' }}
          >
            This invite is meant for{' '}
            <span style={{ color: 'black' }}>
              {firstName} {lastName}
            </span>{' '}
            only. If you were not expecting this offer, you can ignore this
            email. If you are concerned about your account's safety, please
            reply to this email to get in touch with us.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
