import { prisma } from '@/shared/prisma/client'

export async function createSample(data: {
	batchId: number
	materialTypeId: number
	name: string
}) {
	return prisma.sample.create({
		data,
		include: {
			materialType: {
				include: {
					category: true,
				},
			},
			batch: {
				include: {
					rawMaterial: true,
				},
			},
		},
	})
}

export async function getSamples(filters?: {
	batchId?: number
	materialTypeId?: number
}) {
	const where = {
		...(filters?.batchId ? { batchId: filters.batchId } : {}),
		...(filters?.materialTypeId
			? { materialTypeId: filters.materialTypeId }
			: {}),
	}

	return prisma.sample.findMany({
		where: Object.keys(where).length ? where : undefined,
		include: {
			materialType: {
				include: {
					category: true,
				},
			},
			batch: {
				include: {
					rawMaterial: true,
				},
			},
		},
		orderBy: {
			createdAt: 'desc',
		},
	})
}
