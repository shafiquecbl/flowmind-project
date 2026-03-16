import { loadPromptTemplate } from './prompts';

// Resolves template variables in prompt templates.
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 step 6

interface PromptContext {
  profile: string;
  projectBrain: string;
  allPhaseDocs: string;
  prevPhaseOutput: string;
  memory: string;
  clientName: string;
  developerName: string;
  isRerun: boolean;
  changeRequest?: string;
  rerunReason?: string;
}

export function buildSystemPrompt(phaseNumber: number, context: PromptContext): string {
  let prompt = loadPromptTemplate(phaseNumber);

  // Replace simple variables
  prompt = prompt.replace(/\{\{PROFILE\}\}/g, context.profile);
  prompt = prompt.replace(/\{\{PROJECT_BRAIN\}\}/g, context.projectBrain);
  prompt = prompt.replace(/\{\{ALL_PHASE_DOCS\}\}/g, context.allPhaseDocs);
  prompt = prompt.replace(/\{\{PREV_PHASE_OUTPUT\}\}/g, context.prevPhaseOutput);
  prompt = prompt.replace(/\{\{MEMORY\}\}/g, context.memory);
  prompt = prompt.replace(/\{\{CLIENT_NAME\}\}/g, context.clientName);
  prompt = prompt.replace(/\{\{DEVELOPER_NAME\}\}/g, context.developerName);

  // Handle conditional blocks
  if (context.isRerun && context.changeRequest) {
    prompt = prompt.replace(/\{\{#if IS_RERUN\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1');
    prompt = prompt.replace(/\{\{CHANGE_REQUEST\}\}/g, context.changeRequest);
    prompt = prompt.replace(/\{\{RERUN_REASON\}\}/g, context.rerunReason || '');
  } else {
    prompt = prompt.replace(/\{\{#if IS_RERUN\}\}[\s\S]*?\{\{\/if\}\}/g, '');
  }

  // Handle memory conditional
  if (context.memory) {
    prompt = prompt.replace(/\{\{#if MEMORY\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1');
  } else {
    prompt = prompt.replace(/\{\{#if MEMORY\}\}[\s\S]*?\{\{\/if\}\}/g, '');
  }

  // Clean any remaining unresolved placeholders
  prompt = prompt.replace(/\{\{[^}]+\}\}/g, '');

  return prompt.trim();
}
