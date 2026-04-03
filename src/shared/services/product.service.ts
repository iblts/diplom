import { prisma } from '@/shared/prisma/client'

export async function createProduct(data: {
	batchId: number
	productTypeId: number
}) {
	return prisma.product.create({
		data,
	})
}

export async function getProducts(query: string | null = null) {
	if (!query) {
		return prisma.productType.findMany()
	}

	return prisma.productType.findMany({
		where: {
			name: {
				contains: query,
				mode: 'insensitive',
			},
		},
	})
}
