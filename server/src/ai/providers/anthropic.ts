import Anthropic from '@anthropic-ai/sdk';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 step 9-10

export async function* streamAnthropicChat(
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
): AsyncGenerator<{ type: 'token' | 'done'; content?: string; usage?: any; stopReason?: string }> {
  // TODO: Implement streaming with @anthropic-ai/sdk
  // Use client.messages.stream() — yields MessageStreamEvent
  throw new Error('Anthropic provider not yet implemented.');
}
