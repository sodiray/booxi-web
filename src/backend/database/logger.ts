import type { Logger } from 'drizzle-orm/logger'

class DrizzleLogger implements Logger {
  logQuery(query: string, params: unknown[]): void {
    let q = query
    for (const idx of params.keys()) {
      q = q.replaceAll(`$${idx + 1}`, formatParam(params[idx]))
    }
    console.info({ sql: q, params })
  }
}

const formatParam = (param: unknown): string => {
  const type = typeof param
  switch (type) {
    case 'string':
      return `'${param}'`
    case 'number':
      return `${param}`
    case 'boolean':
      return param ? 'true' : 'false'
    default:
      return `${param}`
  }
}

export const logger = new DrizzleLogger()
