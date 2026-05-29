import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'
import pg from 'pg'
import { PrismaClient } from './generated/client'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
	throw new Error('DATABASE_URL is not defined')
}

const pool = new pg.Pool({
	connectionString,
	ssl: false,
})

const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({
	adapter,
})
