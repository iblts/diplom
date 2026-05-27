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

export async function getSamples(batchId?: number) {
	return prisma.sample.findMany({
		where: batchId ? { batchId } : undefined,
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
