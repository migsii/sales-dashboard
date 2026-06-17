// src/routes/dashboard/+page.server.ts
import { db } from '$lib/server/db';
import { sales } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load = (async ({ locals }) => {
	const allSales = await db.select().from(sales);

	// Calculate insights on the server for speed
	const totalRevenue = allSales.reduce((acc, s) => acc + s.amount, 0);
	const avgSale = totalRevenue / (allSales.length || 1);

	// Find top performing category
	const categories = allSales.reduce(
		(acc, s) => {
			acc[s.category] = (acc[s.category] || 0) + s.amount;
			return acc;
		},
		{} as Record<string, number>
	);

	const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

	return {
		allSales,
		stats: {
			totalRevenue: `$${totalRevenue.toLocaleString()}`,
			avgSale: `$${avgSale.toFixed(2)}`,
			topCategory: topCategory,
			count: allSales.length
		},
		user: locals.user
	};
}) satisfies PageServerLoad;
