import { prisma } from '../index';

// Gathers all context for an AI agent call.
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 step 5

export interface CompiledContext {
  profile: string;
  projectBrain: string;
  allPhaseDocs: string;
  prevPhaseOutput: string;
  memory: string;
  clientName: string;
  developerName: string;
}

export async function compileContext(
  userId: string,
  projectId: string,
  iterationId: string,
  phaseNumber: number
): Promise<CompiledContext> {
  // TODO: Implement full context compilation
  // 1. Load user profile → format as string
  // 2. Load project brain
  // 3. Load all completed phase documents for this iteration
  // 4. Load the most recent document from phase N-1 as PREV_PHASE_OUTPUT
  // 5. Load relevant memory entries (max 5, most recent)
  // 6. Load project.clientName
  // 7. Return assembled context

  throw new Error('Context compiler not yet implemented. See .ai/context/phase6_flows.md FLOW-004.');
}
