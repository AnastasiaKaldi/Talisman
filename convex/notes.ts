import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';

export const list = query({
  args: {
    type: v.optional(v.union(v.literal('dm'), v.literal('player'))),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    if (args.type) {
      return await ctx.db
        .query('notes')
        .withIndex('by_author_type', (q) =>
          q.eq('authorId', userId).eq('type', args.type!)
        )
        .order('desc')
        .collect();
    }
    return await ctx.db
      .query('notes')
      .withIndex('by_author', (q) => q.eq('authorId', userId))
      .order('desc')
      .collect();
  },
});

export const get = query({
  args: { id: v.id('notes') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const note = await ctx.db.get(args.id);
    if (!note || note.authorId !== userId) return null;
    return note;
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    type: v.union(v.literal('dm'), v.literal('player')),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    return await ctx.db.insert('notes', {
      authorId: userId,
      title: args.title,
      content: args.content,
      type: args.type,
      tags: args.tags ?? [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id('notes'),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const note = await ctx.db.get(args.id);
    if (!note || note.authorId !== userId) throw new Error('Not found');
    const { id, ...rest } = args;
    await ctx.db.patch(id, { ...rest, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id('notes') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const note = await ctx.db.get(args.id);
    if (!note || note.authorId !== userId) throw new Error('Not found');
    await ctx.db.delete(args.id);
  },
});
