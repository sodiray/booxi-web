import { anthropic } from '@ai-sdk/anthropic'
import { google as gemini } from '@ai-sdk/google'
import { groq } from '@ai-sdk/groq'
import { mistral } from '@ai-sdk/mistral'
import { openai } from '@ai-sdk/openai'
import {
  generateObject as aigo,
  generateText as aigt,
  streamText as aist,
  CoreMessage,
  Message
} from 'ai'
import { z } from 'zod'

export type Provider = 'openai' | 'anthropic' | 'gemini' | 'groq' | 'mistral'

const providersByKey = {
  openai,
  anthropic,
  gemini,
  groq,
  mistral
} satisfies Record<Provider, Function>

export const createGptClient = (ai: {
  generateText: typeof aigt
  streamText: typeof aist
  generateObject: typeof aigo
}) => {
  const chatComplete = async ({
    provider,
    messages,
    model,
    prompt,
    system,
    temperature,
    maxTokens
  }: {
    provider: Provider
    messages?: CoreMessage[] | Omit<Message, 'id'>[]
    system?: string
    model: string
    prompt?: string
    temperature?: number
    maxTokens?: number
  }) => {
    const { text, usage } = await ai.generateText({
      model: providersByKey[provider](model),
      system,
      prompt,
      messages,
      temperature,
      maxTokens
    })

    return { text, usage }
  }

  const analyzeImage = async <TObject>({
    imageData,
    prompt,
    model = 'gpt-4o',
    temperature = 0.1,
    maxTokens = 1500,
    schema
  }: {
    imageData: string
    prompt: string
    model?: string
    temperature?: number
    maxTokens?: number
    schema: z.Schema<TObject, z.ZodTypeDef, any>
  }) => {
    // Ensure the image data is properly formatted
    const isBase64 = imageData.startsWith('data:image/')
    const imageUrl = isBase64
      ? imageData
      : `data:image/jpeg;base64,${imageData}`

    const { object, usage } = await ai.generateObject<TObject>({
      model: providersByKey.openai(model),
      messages: [
        {
          role: 'user' as const,
          content: [
            {
              type: 'text' as const,
              text: prompt
            },
            {
              type: 'image' as const,
              image: imageUrl
            }
          ]
        }
      ],
      temperature,
      maxTokens,
      schema
    })

    return {
      analysis: object,
      usage
    }
  }

  return {
    text: chatComplete,
    vision: analyzeImage
  }
}
