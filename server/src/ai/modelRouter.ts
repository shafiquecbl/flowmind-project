// Resolves which LLM provider and model to use for each agent.
// Reference: docs/sdlc-phases/phase7_architecture.md Section 2 (Model Router)

interface ResolvedModel {
  provider: 'anthropic' | 'google' | 'openai';
  model: string;
}

const AGENT_DEFAULTS: Record<number, ResolvedModel> = {
  1: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  2: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  3: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  4: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  5: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  6: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  7: { provider: 'anthropic', model: 'claude-opus-4-20250514' },
  8: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' },
  0: { provider: 'anthropic', model: 'claude-sonnet-4-20250514' }, // Brain extractor
};

export function resolveModel(
  phaseNumber: number,
  userPreferences: Record<string, string>,
  availableProviders: string[]
): ResolvedModel {
  // TODO: Implement full resolution logic:
  // 1. Check user preference for this phase agent
  // 2. If set and provider available → use it
  // 3. Else use agent default
  // 4. If default provider not available → fallback chain (anthropic → google → openai)

  const defaultModel = AGENT_DEFAULTS[phaseNumber] || AGENT_DEFAULTS[1];

  if (availableProviders.includes(defaultModel.provider)) {
    return defaultModel;
  }

  // Fallback
  for (const provider of ['anthropic', 'google', 'openai'] as const) {
    if (availableProviders.includes(provider)) {
      return { provider, model: getDefaultModelForProvider(provider) };
    }
  }

  throw new Error('No AI provider available. Configure at least one API key.');
}

function getDefaultModelForProvider(provider: string): string {
  switch (provider) {
    case 'anthropic': return 'claude-sonnet-4-20250514';
    case 'google': return 'gemini-2.0-flash';
    case 'openai': return 'gpt-4o';
    default: throw new Error(`Unknown provider: ${provider}`);
  }
}
