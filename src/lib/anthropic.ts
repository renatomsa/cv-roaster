import Anthropic from '@anthropic-ai/sdk';
import type { AnalysisResult } from '@/types/analysis';
import { AnalysisResultSchema } from './schemas';
import { ROASTER_SYSTEM_PROMPT, buildUserPrompt } from './prompts';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function analyzeCV(cvText: string, jobDescription: string): Promise<AnalysisResult> {
  const message = await client.beta.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 8192,
    betas: ['prompt-caching-2024-07-31'],
    system: [
      {
        type: 'text',
        text: ROASTER_SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(cvText, jobDescription),
      },
    ],
  });

  if (message.stop_reason === 'max_tokens') {
    throw new Error('A resposta da IA foi cortada — tente com um currículo menor ou sem a descrição da vaga.');
  }

  const textBlock = message.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('Formato de resposta inesperado da IA');
  }

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(textBlock.text);
  } catch {
    const stripped = textBlock.text
      .replace(/^```(?:json)?\s*/m, '')
      .replace(/\s*```\s*$/m, '')
      .trim();
    rawJson = JSON.parse(stripped);
  }

  return AnalysisResultSchema.parse(rawJson);
}
