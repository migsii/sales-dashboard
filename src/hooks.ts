import { deLocalizeUrl } from '$lib/paraglide/runtime';
import { redirect, type Handle } from '@sveltejs/kit';

export const reroute = (request) => deLocalizeUrl(request.url).pathname;

export const handle: Handle = async ({ event, resolve }) => {
	const session = event.cookies.get('auth_session');

	// Protect the root and all subpages, except /login
	if (!session && event.url.pathname !== '/login') {
		throw redirect(303, '/login');
	}

	// Prevent logged-in users from seeing the login page again
	if (session && event.url.pathname === '/login') {
		throw redirect(303, '/');
	}

	return resolve(event);
};
