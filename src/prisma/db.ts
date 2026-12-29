import 'dotenv/config';
import 'temporal-polyfill/global';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

type PostgresDb = ReturnType<typeof postgres<typeof contract>>;

const globalForDb = globalThis as typeof globalThis & {
  __techviveDb?: PostgresDb;
};

function createDb(): PostgresDb {
  return postgres({
    contract,
    url: process.env['DATABASE_URL']!,
  });
}

export const db: PostgresDb = globalForDb.__techviveDb ?? createDb();

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__techviveDb = db;
}
