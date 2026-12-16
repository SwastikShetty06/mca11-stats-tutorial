import { MODULES_META } from './courseData';
import type { FormulaVariable, ModuleMeta, SourceTag } from './types';

export interface FormulaEntry {
  id: string;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  topicId: string;
  topicTitle: string;
  name: string;
  latex: string;
  variables: FormulaVariable[];
  whenToUse: string;
  whenNotToUse?: string;
  sourceTag?: SourceTag;
}

export function extractFormulas(modules: ModuleMeta[] = MODULES_META): FormulaEntry[] {
  const entries: FormulaEntry[] = [];
  for (const mod of modules) {
    for (const topic of mod.topics) {
      let idx = 0;
      for (const block of topic.blocks) {
        if (block.type === 'formula') {
          entries.push({
            id: `${topic.id}-f-${idx++}`,
            moduleId: mod.id,
            moduleNumber: mod.number,
            moduleTitle: mod.title,
            topicId: topic.id,
            topicTitle: topic.title,
            name: block.name,
            latex: block.latex,
            variables: block.variables,
            whenToUse: block.whenToUse,
            whenNotToUse: block.whenNotToUse,
            sourceTag: block.sourceTag,
          });
        }
      }
    }
  }
  return entries;
}

export const FORMULA_SHEET: FormulaEntry[] = extractFormulas();
