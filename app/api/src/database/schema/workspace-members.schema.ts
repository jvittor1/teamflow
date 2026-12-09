import {
  pgEnum,
  pgTable,
  uuid,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

import { users } from './users.schema.js';
import { workspaces } from './workspaces.schema.js';

export const workspaceRoleEnum = pgEnum('workspace_role', [
  'OWNER',
  'ADMIN',
  'MEMBER',
]);

export const workspaceMembers = pgTable(
  'workspace_members',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),

    workspaceId: uuid('workspace_id')
      .notNull()
      .references(() => workspaces.id, { onDelete: 'cascade' }),

    role: workspaceRoleEnum('role').notNull().default('MEMBER'),

    joinedAt: timestamp('joined_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('workspace_members_user_workspace_unique').on(
      table.userId,
      table.workspaceId,
    ),
  ],
);

export type WorkspaceMember = typeof workspaceMembers.$inferSelect;
export type NewWorkspaceMember = typeof workspaceMembers.$inferInsert;
