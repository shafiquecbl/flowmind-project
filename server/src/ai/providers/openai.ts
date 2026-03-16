// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 step 9-10

export async function* streamOpenAIChat(
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
): AsyncGenerator<{ type: 'token' | 'done'; content?: string; usage?: any }> {
  // TODO: Implement streaming with openai SDK
  throw new Error('OpenAI provider not yet implemented.');
}
