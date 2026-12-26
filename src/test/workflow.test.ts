import { describe, it, expect } from 'vitest';
import { canPrepareDraft, goalSchema, workflowResultSchema, sampleOutputs } from '@/lib/workflow';
describe('NexusMind workflow rules', () => {
 it('does not expose execution drafts before human approval', () => { expect(canPrepareDraft(false)).toBe(false); expect(canPrepareDraft(true)).toBe(true); });
 it('requires a meaningful goal', () => { expect(goalSchema.safeParse('short').success).toBe(false); expect(goalSchema.safeParse('Create a product launch plan').success).toBe(true); });
 it('requires all five specialized agent results', () => { expect(workflowResultSchema.safeParse({ agents: sampleOutputs.slice(0, 4), draft: null }).success).toBe(false); expect(workflowResultSchema.safeParse({ agents: sampleOutputs, draft: null }).success).toBe(true); });
});
