import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { agentNames, agentOutputSchema, goalSchema, workflowResultSchema } from './workflow';
export const runAgent = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ goal: goalSchema, index: z.number().int().min(0).max(4), prior: z.array(agentOutputSchema).max(4) })).handler(async ({ data }) => {
 if (data.prior.length !== data.index) throw new Error('Invalid workflow order.');
 const { planAgent } = await import('./agents.server');
 return planAgent(agentNames[data.index] ?? 'Review', data.goal, data.prior);
});
export const saveWorkflow = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ goal: goalSchema, result: workflowResultSchema })).handler(async ({ data, context }) => {
 const { data: row, error } = await context.supabase.from('workflows').insert({ user_id: context.userId, goal: data.goal, result: { agents: data.result.agents, draft: null }, approved: false }).select('id,goal,result,approved,created_at').single();
 if (error) throw new Error('Your plan was created but could not be saved. Please try saving again.');
 return row;
});
export const approveWorkflow = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.string().uuid() })).handler(async ({ data, context }) => {
 const { data: row, error } = await context.supabase.from('workflows').select('id,goal,result,approved,created_at').eq('id', data.id).eq('user_id', context.userId).single();
 if (error || !row) throw new Error('Workflow not found.');
 if (row.approved) return row;
 const result = workflowResultSchema.parse(row.result);
 const { prepareDraft } = await import('./agents.server');
 const draft = await prepareDraft(row.goal, result.agents);
 const { data: updated, error: updateError } = await context.supabase.from('workflows').update({ approved: true, result: { agents: result.agents, draft } }).eq('id', data.id).eq('user_id', context.userId).select('id,goal,result,approved,created_at').single();
 if (updateError) throw new Error('Draft preparation finished but saving failed.');
 return updated;
});
