import { config } from 'dotenv'
import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

config({ path: '.env.local' })

export default defineConfig({
	schema: './src/shared/prisma/schema.prisma',
	datasource: {
		url: env('DATABASE_URL'),
	},
	migrations: {
		seed: 'tsx ./src/shared/prisma/seed.ts',
	},
})
