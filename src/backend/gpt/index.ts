import { generateObject, generateText, streamText } from 'ai'
import { createGptClient } from './client'

export type Gpt = ReturnType<typeof createGptClient>

export const makeGpt = (): Gpt => {
  return createGptClient({
    generateText,
    streamText,
    generateObject
  })
}
