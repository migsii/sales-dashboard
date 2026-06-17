import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { sales } from './schema';
import { faker } from '@faker-js/faker';

async function seed() {
	const url = process.env.DATABASE_URL;
	if (!url) throw new Error('DATABASE_URL is missing!');

	const sql = neon(url);
	const db = drizzle(sql);

	console.log('Clearing existing sales data...');
	await db.delete(sales);

	console.log('Starting professional seed...');

	const mockSales = [];

	for (let i = 0; i < 50; i++) {
		mockSales.push({
			productName: faker.commerce.productName(),
			category: faker.helpers.arrayElement(['Electronics', 'Software', 'Service', 'Hardware']),
			amount: parseFloat(faker.commerce.price({ min: 50, max: 1000 })),
			createdAt: faker.date.recent({ days: 7 })
		});
	}

	await db.insert(sales).values(mockSales);
	console.log('Success! 50 realistic rows added to Neon.');
	process.exit(0);
}

seed().catch(console.error);
