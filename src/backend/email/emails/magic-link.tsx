import {
  Body,
  Container,
  Html,
  Img,
  Preview,
  Section,
  Text
} from '@react-email/components'

export const MagicLinkEmail = ({ token }: { token: string }) => {
  const previewText = `Login to your account`

  return (
    <Html>
      <Preview>{previewText}</Preview>
      <Body style={{}}>
        <Container
          style={{
            margin: '40px auto',
            maxWidth: '465px',
            border: '1px solid #D4D6EC',
            borderRadius: '16px',
            padding: '24px',
            backgroundColor: '#FFF'
          }}
        >
          <Section>
            <Img
              src="https://ai.joinhandshake.com/assets/images/handshake_logo_neon.png"
              width={30}
              height={30}
              alt="Handshake AI Logo"
              style={{ margin: '0 0' }}
            />
          </Section>
          <Section
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <Text
              style={{ fontSize: '15px', lineHeight: '20px', color: 'black' }}
            >
              Your verification code is:
            </Text>

            <Text
              style={{
                color: '#000',
                fontSize: '32px',
                lineHeight: '120%',
                letterSpacing: '-2%',
                fontWeight: '700',
                display: 'block',
                textAlign: 'left',
                margin: '10px 0'
              }}
            >
              {token}
            </Text>
            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: '#D4D6EC',
                margin: '20px 0'
              }}
            />
            <Text
              style={{ fontSize: '12px', lineHeight: '20px', color: '#666666' }}
            >
              Code valid for 15 minutes.
            </Text>
            <Text
              style={{ fontSize: '12px', lineHeight: '20px', color: '#666666' }}
            >
              If you were not expecting this code, you can safely delete this
              email. If you are concerned about your account’s safety, please
              reach out to us at{' '}
              <a href="mailto:move-support@joinhandshake.com">
                move-support@joinhandshake.com
              </a>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
