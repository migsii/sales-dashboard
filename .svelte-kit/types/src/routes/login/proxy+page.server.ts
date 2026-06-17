// @ts-nocheck
import { fail, redirect } from '@sveltejs/kit';
import { verify } from '@node-rs/argon2'; // For checking the password hash
import * as auth from '$lib/server/auth';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';

export const actions = {
	login: async (event: import('./$types').RequestEvent) => {
		const formData = await event.request.formData();
		const username = formData.get('username') as string;
		const password = formData.get('password') as string;

		// 1. Find user in Neon
		const [existingUser] = await db.select().from(user).where(eq(user.username, username));
		if (!existingUser) {
			return fail(400, { message: 'Incorrect username or password' });
		}

		// 2. Verify password
		const validPassword = await verify(existingUser.passwordHash, password);
		if (!validPassword) {
			return fail(400, { message: 'Incorrect username or password' });
		}

		// 3. Create Session & Set Cookie
		const token = auth.generateSessionToken();
		const session = await auth.createSession(token, existingUser.id);
		auth.setSessionTokenCookie(event, token, session.expiresAt);

		throw redirect(302, '/');
	}
};
;null as any as Actions;