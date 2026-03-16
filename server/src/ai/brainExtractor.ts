// Runs after every phase document save.
// Extracts decisions, corrections, preferences into the Project Brain.
// Reference: prompts/sdlc/00-project-brain.md

export async function extractBrain(
  projectId: string,
  phaseNumber: number,
  conversationHistory: string,
  existingBrain: string | null
): Promise<string> {
  // TODO: Implement
  // 1. Load 00-project-brain.md prompt
  // 2. Call LLM with: existing brain + conversation + phase number
  // 3. Return updated brain text
  // 4. Caller saves to projects.project_brain

  throw new Error('Brain extractor not yet implemented. See prompts/sdlc/00-project-brain.md.');
}
