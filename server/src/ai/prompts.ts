import fs from 'fs';
import path from 'path';

// Loads phase-specific prompt templates from /prompts/sdlc/
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 steps 4-6

const PROMPT_DIR = path.join(__dirname, '../../../prompts/sdlc');
const cache = new Map<string, string>();

const PHASE_FILES: Record<number, string> = {
  0: '00-project-brain.md',
  1: '01-discovery.md',
  2: '02-features.md',
  3: '03-scope.md',
  4: '04-user-stories.md',
  5: '05-wireframes.md',
  6: '06-flow-docs.md',
  7: '07-architecture.md',
  8: '08-sprints.md',
};

export function loadPromptTemplate(phaseNumber: number): string {
  const filename = PHASE_FILES[phaseNumber];
  if (!filename) throw new Error(`No prompt template for phase ${phaseNumber}`);
  if (cache.has(filename)) return cache.get(filename)!;
  const filepath = path.join(PROMPT_DIR, filename);
  const content = fs.readFileSync(filepath, 'utf-8');
  cache.set(filename, content);
  return content;
}

export function clearPromptCache() {
  cache.clear();
}
