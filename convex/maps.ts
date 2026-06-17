import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';

export const list = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query('maps')
      .withIndex('by_dm', (q) => q.eq('dmId', userId))
      .order('desc')
      .collect();
  },
});

export const get = query({
  args: { id: v.id('maps') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const map = await ctx.db.get(args.id);
    if (!map || map.dmId !== userId) return null;
    return map;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    return await ctx.db.insert('maps', {
      dmId: userId,
      name: args.name,
      description: args.description,
      imageUrl: args.imageUrl,
      gridEnabled: false,
      gridSize: 50,
      pins: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: { id: v.id('maps'), data: v.any() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const map = await ctx.db.get(args.id);
    if (!map || map.dmId !== userId) throw new Error('Not found');
    await ctx.db.patch(args.id, { ...args.data, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id('maps') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const map = await ctx.db.get(args.id);
    if (!map || map.dmId !== userId) throw new Error('Not found');
    await ctx.db.delete(args.id);
  },
});
