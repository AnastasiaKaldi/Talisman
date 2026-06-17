import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';
import { authTables } from '@convex-dev/auth/server';

export default defineSchema({
  ...authTables,

  profiles: defineTable({
    userId: v.id('users'),
    username: v.string(),
    displayName: v.string(),
    avatarUrl: v.optional(v.string()),
    role: v.union(v.literal('dm'), v.literal('player'), v.literal('both')),
    createdAt: v.number(),
  }).index('by_userId', ['userId']),

  notes: defineTable({
    authorId: v.id('users'),
    title: v.string(),
    content: v.string(),
    type: v.union(v.literal('dm'), v.literal('player')),
    tags: v.array(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_author', ['authorId'])
    .index('by_author_type', ['authorId', 'type']),

  characters: defineTable({
    playerId: v.id('users'),
    name: v.string(),
    race: v.string(),
    background: v.string(),
    alignment: v.string(),
    level: v.number(),
    experience: v.number(),
    nextLevelExp: v.number(),
    classes: v.array(
      v.object({
        name: v.string(),
        level: v.number(),
      })
    ),
    stats: v.object({
      str: v.number(),
      dex: v.number(),
      con: v.number(),
      int: v.number(),
      wis: v.number(),
      cha: v.number(),
    }),
    savingThrows: v.object({
      str: v.boolean(),
      dex: v.boolean(),
      con: v.boolean(),
      int: v.boolean(),
      wis: v.boolean(),
      cha: v.boolean(),
    }),
    skills: v.array(
      v.object({
        name: v.string(),
        proficient: v.boolean(),
        expertise: v.boolean(),
      })
    ),
    hp: v.object({
      current: v.number(),
      maximum: v.number(),
      temporary: v.number(),
    }),
    armorClass: v.number(),
    initiative: v.number(),
    speed: v.number(),
    proficiencyBonus: v.number(),
    passiveWisdom: v.number(),
    languages: v.array(v.string()),
    backstory: v.optional(v.string()),
    appearance: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    equipment: v.array(
      v.object({
        name: v.string(),
        type: v.string(),
        damage: v.optional(v.string()),
        damageType: v.optional(v.string()),
        attackBonus: v.optional(v.number()),
        armorBonus: v.optional(v.number()),
        notes: v.optional(v.string()),
      })
    ),
    spells: v.object({
      spellcastingAbility: v.optional(v.string()),
      spellSaveDC: v.optional(v.number()),
      spellAttackBonus: v.optional(v.number()),
      slots: v.array(
        v.object({
          circle: v.number(),
          total: v.number(),
          used: v.number(),
        })
      ),
      known: v.array(
        v.object({
          name: v.string(),
          circle: v.number(),
          school: v.string(),
          castingTime: v.string(),
          range: v.string(),
          components: v.string(),
          duration: v.string(),
          description: v.string(),
          prepared: v.boolean(),
        })
      ),
    }),
    conditions: v.array(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_player', ['playerId']),

  encounters: defineTable({
    dmId: v.id('users'),
    name: v.string(),
    description: v.optional(v.string()),
    participants: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        initiative: v.number(),
        initiativeBonus: v.number(),
        hp: v.object({
          current: v.number(),
          maximum: v.number(),
        }),
        armorClass: v.number(),
        type: v.union(v.literal('player'), v.literal('npc'), v.literal('monster')),
        conditions: v.array(v.string()),
        notes: v.optional(v.string()),
        avatarUrl: v.optional(v.string()),
      })
    ),
    round: v.number(),
    currentTurnIndex: v.number(),
    status: v.union(v.literal('setup'), v.literal('active'), v.literal('completed')),
    log: v.array(
      v.object({
        round: v.number(),
        turn: v.number(),
        actorName: v.string(),
        action: v.string(),
        timestamp: v.number(),
      })
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_dm', ['dmId']),

  maps: defineTable({
    dmId: v.id('users'),
    name: v.string(),
    description: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    imageStorageId: v.optional(v.id('_storage')),
    gridEnabled: v.boolean(),
    gridSize: v.number(),
    pins: v.array(
      v.object({
        id: v.string(),
        x: v.number(),
        y: v.number(),
        label: v.string(),
        type: v.union(
          v.literal('location'),
          v.literal('danger'),
          v.literal('treasure'),
          v.literal('npc'),
          v.literal('custom')
        ),
        color: v.optional(v.string()),
        notes: v.optional(v.string()),
      })
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_dm', ['dmId']),
});
