import crypto from 'crypto'
import { isObject } from 'radash'
import type { Id, Model } from './model'

/**
 * Given a value, returns a hashed string
 * that can be used as an identifier in
 * db.
 */
export const hash = <TValue extends string | object>(value: TValue) => {
  return crypto
    .createHash('md5')
    .update(isObject(value) ? JSON.stringify(value) : value)
    .digest('hex')
}

export const id = <TModel extends Model>(
  model: TModel,
  rand?: string
): Id<TModel> => {
  const r = rand ?? crypto.randomBytes(12).toString('hex')
  return `${model}_${r}`
}

export default {
  hash,
  id
}
