import Anthropic from '@anthropic-ai/sdk'
import { AnalysisSchema, type Analysis } from './schema.js'
import { EVALUATION_SYSTEM_PROMPT, USER_PROMPT_TEMPLATE } from './prompts.js'

interface ScorerOptions {
  apiKey?: string
  model?: string
  candidateName?: string
  partyName?: string
}

export async function scoreProgram(
  programText: string,
  options: ScorerOptions = {}
): Promise<Analysis> {
  const client = new Anthropic({
    apiKey: options.apiKey || process.env.ANTHROPIC_API_KEY,
  })

  const model = options.model || 'claude-sonnet-4-5-20250929'

  const response = await client.messages.create({
    model,
    max_tokens: 4096,
    system: EVALUATION_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: USER_PROMPT_TEMPLATE(programText, options.candidateName, options.partyName),
      },
    ],
  })

  const textBlock = response.content.find((block) => block.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude')
  }

  // Extract JSON from the response (handle markdown code blocks)
  let jsonStr = textBlock.text.trim()
  const jsonMatch = jsonStr.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/)
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim()
  }

  const parsed = JSON.parse(jsonStr)
  const validated = AnalysisSchema.parse(parsed)

  return validated
}
