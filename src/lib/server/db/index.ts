import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { DATABASE_URL } from '$app/env/private';
import * as schema from './schema';

const databaseUrl = DATABASE_URL ?? process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL is not set');

const client = neon(databaseUrl);
export const db = drizzle(client, { schema });
