import { z } from 'zod';
export const agentNames = ['Research', 'Strategy', 'Execution', 'Risk', 'Review'] as const;
export const agentOutputSchema = z.object({ summary: z.string().min(1).max(3000), findings: z.array(z.string().max(3000)).min(1).max(8), tasks: z.array(z.string().max(1000)).max(6) });
export const workflowResultSchema = z.object({ agents: z.array(agentOutputSchema).length(5), draft: z.string().max(20000).nullable() });
export const goalSchema = z.string().trim().min(10, 'Describe your goal in at least 10 characters.').max(2000);
export type AgentOutput = z.infer<typeof agentOutputSchema>;
export type WorkflowResult = z.infer<typeof workflowResultSchema>;
export function canPrepareDraft(approved: boolean) { return approved; }
export const sampleGoal = 'Plan a sustainable product launch within a $20,000 budget.';
export const sampleOutputs: AgentOutput[] = [
 { summary: 'A focused launch starts with validated demand.', findings: ['Interview 10 potential customers before committing to production.', 'Compare three suppliers for materials, lead times, and sustainability evidence.', 'Treat market assumptions as hypotheses; no live web research has been performed.'], tasks: [] },
 { summary: 'Launch in three phases: validate, prepare, release.', findings: ['Weeks 1–2: validate demand and select suppliers.', 'Weeks 3–6: develop packaging and a small pilot batch.', 'Allocate $8,000 to materials, $4,500 to packaging, $5,000 to marketing, and $2,500 to contingency.'], tasks: [] },
 { summary: 'Three actions are ready for your approval.', findings: ['Prepare a supplier quote request.', 'Write a product launch brief.', 'Create a six-week campaign outline.'], tasks: ['Supplier quote request', 'Product launch brief', 'Campaign outline'] },
 { summary: 'Validate environmental claims before launch.', findings: ['Supplier delays may affect the launch date.', 'Unverified sustainability claims create reputational risk.', 'Keep the $2,500 contingency untouched until supplier pricing is confirmed.'], tasks: [] },
 { summary: 'The plan is coherent, with clear validation gates.', findings: ['The illustrative allocations total $20,000.', 'Confirm demand, supplier evidence, and final quotes before spending.', 'Execution drafts require human approval; no outside actions are taken.'], tasks: [] },
];
