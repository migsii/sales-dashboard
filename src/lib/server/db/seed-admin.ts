import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { user } from './schema';
import { hash } from '@node-rs/argon2';

async function createAdmin() {
	const url = process.env.DATABASE_URL;
	if (!url) throw new Error('DATABASE_URL is missing from .env file!');

	const sql = neon(url);
	const db = drizzle(sql);

	const username = 'admin';
	const password = 'test123';

	console.log('Generating hash...');
	const passwordHash = await hash(password);

	console.log('Creating user in Neon...');
	await db.insert(user).values({
		id: crypto.randomUUID(),
		username,
		passwordHash
	});

	console.log('Admin user created successfully!');
	process.exit(0);
}

createAdmin().catch(console.error);
