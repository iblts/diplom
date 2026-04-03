import type { Alert, Batch, Product, Test } from '@prisma/client'

export type FullBatch = Batch & {
	products: (Product & {
		tests: (Test & {
			alerts: Alert[]
		})[]
	})[]
}

export type FullProduct = {
	batch: {
		id: number
		createdAt: Date
		productionDate: Date
		rawMaterial: string
	}
	productType: {
		id: number
		name: string
	}
} & {
	id: number
	batchId: number
	productTypeId: number
	createdAt: Date
}
