import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { env } from '$env/dynamic/private'; // SvelteKit uses this
import 'dotenv/config'; // Standard Node/tsx uses this

const databaseUrl = env?.DATABASE_URL || process.env.DATABASE_URL;

console.log('database url', databaseUrl);

if (!databaseUrl) {
	throw new Error('DATABASE_URL is not defined');
}

const sql = neon(databaseUrl);
export const db = drizzle(sql);
