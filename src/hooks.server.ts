import { sequence } from '@sveltejs/kit/hooks';
import * as auth from '$lib/server/auth';
import { redirect, type Handle } from '@sveltejs/kit';
import { paraglideMiddleware } from '$lib/paraglide/server';

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ request, locale }) => {
		event.request = request;

		return resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%paraglide.lang%', locale)
		});
	});

const handleAuth: Handle = async ({ event, resolve }) => {
	const sessionToken = event.cookies.get(auth.sessionCookieName);

	if (!sessionToken) {
		event.locals.user = null;
		event.locals.session = null;
	} else {
		const { session, user } = await auth.validateSessionToken(sessionToken);
		if (session) {
			auth.setSessionTokenCookie(event, sessionToken, session.expiresAt);
		} else {
			auth.deleteSessionTokenCookie(event);
		}
		event.locals.user = user;
		event.locals.session = session;
	}

	const isLoginPath = event.url.pathname === '/login';
	const isDashboardPath = event.url.pathname.startsWith('/dashboard');
	const isRootPath = event.url.pathname === '/';

	if (!event.locals.user && isDashboardPath) {
		throw redirect(302, '/login');
	}

	if (event.locals.user && (isLoginPath || isRootPath)) {
		throw redirect(302, '/dashboard');
	}

	return resolve(event);
};

export const handle: Handle = sequence(handleParaglide, handleAuth);
