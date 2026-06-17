// @ts-nocheck
import { db } from '$lib/server/db';
import { sales } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load = async ({ locals }: Parameters<PageServerLoad>[0]) => {
	// We know the user is authenticated because the hook let us pass!
	const allSales = await db.select().from(sales);

	// Perform calculations for your stats
	const totalRevenue = allSales.reduce((acc, sale) => acc + sale.amount, 0);

	return {
		user: locals.user, // Pass user info to greet them
		allSales,
		totalRevenue
	};
};
