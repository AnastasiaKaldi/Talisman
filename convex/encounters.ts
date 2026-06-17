import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';

export const list = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query('encounters')
      .withIndex('by_dm', (q) => q.eq('dmId', userId))
      .order('desc')
      .collect();
  },
});

export const get = query({
  args: { id: v.id('encounters') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const enc = await ctx.db.get(args.id);
    if (!enc || enc.dmId !== userId) return null;
    return enc;
  },
});

export const create = mutation({
  args: { name: v.string(), description: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    return await ctx.db.insert('encounters', {
      dmId: userId,
      name: args.name,
      description: args.description,
      participants: [],
      round: 0,
      currentTurnIndex: 0,
      status: 'setup',
      log: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: { id: v.id('encounters'), data: v.any() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const enc = await ctx.db.get(args.id);
    if (!enc || enc.dmId !== userId) throw new Error('Not found');
    await ctx.db.patch(args.id, { ...args.data, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id('encounters') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const enc = await ctx.db.get(args.id);
    if (!enc || enc.dmId !== userId) throw new Error('Not found');
    await ctx.db.delete(args.id);
  },
});
