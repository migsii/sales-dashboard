import { pgTable, serial, text, doublePrecision, timestamp } from 'drizzle-orm/pg-core';

export const sales = pgTable('sales', {
	id: serial('id').primaryKey(),
	productName: text('product_name').notNull(),
	category: text('category').notNull(),
	amount: doublePrecision('amount').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export type User = typeof user.$inferSelect;
export type Session = typeof session.$inferSelect;
