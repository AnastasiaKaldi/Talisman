import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';

export const list = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query('characters')
      .withIndex('by_player', (q) => q.eq('playerId', userId))
      .collect();
  },
});

export const get = query({
  args: { id: v.id('characters') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const char = await ctx.db.get(args.id);
    if (!char || char.playerId !== userId) return null;
    return char;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    race: v.string(),
    background: v.string(),
    alignment: v.string(),
    classes: v.array(v.object({ name: v.string(), level: v.number() })),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    return await ctx.db.insert('characters', {
      playerId: userId,
      name: args.name,
      race: args.race,
      background: args.background,
      alignment: args.alignment,
      level: 1,
      experience: 0,
      nextLevelExp: 300,
      classes: args.classes,
      stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
      savingThrows: { str: false, dex: false, con: false, int: false, wis: false, cha: false },
      skills: [],
      hp: { current: 10, maximum: 10, temporary: 0 },
      armorClass: 10,
      initiative: 0,
      speed: 30,
      proficiencyBonus: 2,
      passiveWisdom: 10,
      languages: ['Common'],
      equipment: [],
      spells: { slots: [], known: [] },
      conditions: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id('characters'),
    data: v.any(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const char = await ctx.db.get(args.id);
    if (!char || char.playerId !== userId) throw new Error('Not found');
    await ctx.db.patch(args.id, { ...args.data, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id('characters') },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error('Not authenticated');
    const char = await ctx.db.get(args.id);
    if (!char || char.playerId !== userId) throw new Error('Not found');
    await ctx.db.delete(args.id);
  },
});
