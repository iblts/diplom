import { prisma } from '@/shared/prisma/client'

export async function createBatch(data: {
	rawMaterial: string
	productionDate: Date
}) {
	return prisma.batch.create({
		data,
	})
}

export async function getBatches() {
	return prisma.batch.findMany({
		include: {
			products: {
				include: {
					tests: {
						include: {
							alerts: true,
						},
					},
				},
			},
		},
		orderBy: {
			createdAt: 'desc',
		},
	})
}
