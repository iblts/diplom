import { prisma } from '@/shared/prisma/client'
import { getStandardForProductType } from './standard.service'
import { validateTest } from './test-validation.service'

export async function createTest(data: {
	productId: number
	strength: number
	weight: number
	width: number
	height: number
	depth: number
}) {
	const product = await prisma.product.findUnique({
		where: { id: data.productId },
	})

	if (!product) throw new Error('Product not found')

	const standard = await getStandardForProductType(product.productTypeId)

	if (!standard) throw new Error('Standard not configured')

	const test = await prisma.test.create({
		data,
	})

	const violations = validateTest(data, standard)

	for (const message of violations) {
		await prisma.alert.create({
			data: {
				testId: test.id,
				message,
				severity: 'CRITICAL',
			},
		})
	}

	return {
		test,
		violations,
	}
}

export async function getTests() {
	return prisma.test.findMany({
		include: {
			product: true,
			alerts: true,
		},
	})
}
