import z from 'zod'

if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config({ path: '.env' })
}

let missing: string[] = []

const get = <T = string>(
  name: string,
  defaultValue?: T | null,
  cast?: (v: any) => T
): T => {
  const val = process.env[name]
  if (!val) {
    if (defaultValue !== undefined) {
      return defaultValue as T
    }
    missing.push(name)
    return undefined as unknown as T
  }
  return cast ? cast(val) : (val as unknown as T)
}

const env = (() => {
  try {
    return z.enum(['local', 'preview', 'production']).parse(get('APP_ENV'))
  } catch (err) {
    throw new Error('Cannot run app without an APP_ENV environment variable', {
      cause: err
    })
  }
})()

const preconfig = {
  env,
  /**
   * @example http://localhost:8300
   * @example https://site.com
   * @exmaple http://staging.site.com
   */
  baseUrl: get('APP_BASE_URL'),
  auth: {
    tokenSignature: get('TOKEN_SIG_SECRET'),
    mobileAppKey: get('MOBILE_APP_KEY')
  },
  s3: {
    endpoint: get('S3_ENDPOINT'),
    region: 'eu-west-1',
    accessKey: get('S3_ACCESS_KEY'),
    secretKey: get('S3_SECRET_KEY'),
    bucket: get('S3_BUCKET')
  },
  postgres: {
    connectionString: get('POSTGRES_CONNECTION_STRING')
  },
  debug: {
    queries: get('DEBUG_PG_QUERIES', false, x => !!x)
  },
  temporal: {
    namespace: get('TEMPORAL_NAMESPACE'),
    taskQueue: get('TEMPORAL_TASK_QUEUE'),
    address: get('TEMPORAL_ADDRESS'),
    ca: {
      pem: get('TEMPORAL_CA_PEM'),
      key: get('TEMPORAL_CA_KEY')
    }
  },
  postmark: {
    token: get('POSTMARK_TOKEN')
  },
  pusher: {
    appId: get('PUSHER_APP_ID'),
    key: get('PUSHER_KEY'),
    secret: get('PUSHER_SECRET'),
    cluster: get('PUSHER_CLUSTER')
  },
  ably: {
    key: get('ABLY_KEY')
  },
  deepgram: {
    apiKey: get('DEEPGRAM_API_KEY')
  },
  daily: {
    apiKey: get('DAILY_API_KEY')
  },
  livekit: {
    serverUrl: get('LIVEKIT_SERVER_URL'),
    apiKey: get('LIVEKIT_API_KEY'),
    apiSecret: get('LIVEKIT_API_SECRET')
  }
}

if (missing.length > 0) {
  console.warn(
    `Missing required environment varaibles:\n  ${missing.join('\n  ')}`
  )
}

export type Config = typeof preconfig

export const config = preconfig as Config
