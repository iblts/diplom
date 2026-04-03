import { prisma } from '@/shared/prisma/client'

export async function getStandardForProductType(productTypeId: number) {
	return prisma.standard.findFirst({
		where: {
			productTypeId,
		},
	})
}
