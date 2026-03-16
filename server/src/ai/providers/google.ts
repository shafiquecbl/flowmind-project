// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 step 9-10

export async function* streamGoogleChat(
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
): AsyncGenerator<{ type: 'token' | 'done'; content?: string; usage?: any }> {
  // TODO: Implement streaming with @google/generative-ai
  throw new Error('Google provider not yet implemented.');
}
