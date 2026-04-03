import { AlertSeverity, UserRole } from '@prisma/client'
import { prisma } from './client'

async function main() {
	console.log('Seeding database...')

	/*
  PRODUCT TYPES
  */

	const brick = await prisma.productType.create({
		data: { name: 'Brick' },
	})

	const concreteBlock = await prisma.productType.create({
		data: { name: 'Concrete Block' },
	})

	const slab = await prisma.productType.create({
		data: { name: 'Concrete Slab' },
	})

	/*
  STANDARDS
  */

	await prisma.standard.createMany({
		data: [
			{
				productTypeId: brick.id,
				minStrength: 12,
				maxWeight: 4.5,
				minWidth: 240,
				maxWidth: 260,
				minHeight: 60,
				maxHeight: 80,
				minDepth: 110,
				maxDepth: 130,
			},

			{
				productTypeId: concreteBlock.id,
				minStrength: 8,
				maxWeight: 12,
				minWidth: 380,
				maxWidth: 420,
				minHeight: 180,
				maxHeight: 220,
				minDepth: 180,
				maxDepth: 220,
			},

			{
				productTypeId: slab.id,
				minStrength: 20,
				maxWeight: 200,
				minWidth: 950,
				maxWidth: 1050,
				minHeight: 90,
				maxHeight: 110,
				minDepth: 950,
				maxDepth: 1050,
			},
		],
	})

	/*
  USERS
  */

	await prisma.user.createMany({
		data: [
			{
				name: 'Admin',
				email: 'admin@test.com',
				role: UserRole.ADMIN,
			},

			{
				name: 'Lab Operator',
				email: 'lab@test.com',
				role: UserRole.LABORATORY,
			},

			{
				name: 'Client',
				email: 'client@test.com',
				role: UserRole.CLIENT,
			},
		],
	})

	/*
  BATCHES
  */

	const batches = []

	for (let i = 1; i <= 5; i++) {
		const batch = await prisma.batch.create({
			data: {
				rawMaterial: `Cement M${400 + i * 50}`,
				productionDate: new Date(Date.now() - i * 86400000),
			},
		})

		batches.push(batch)
	}

	/*
  PRODUCTS
  */

	const productTypes = [brick, concreteBlock, slab]

	const products = []

	for (const batch of batches) {
		for (let i = 0; i < 5; i++) {
			const type = productTypes[Math.floor(Math.random() * productTypes.length)]

			const product = await prisma.product.create({
				data: {
					batchId: batch.id,
					productTypeId: type.id,
				},
			})

			products.push(product)
		}
	}

	/*
  TESTS
  */

	const tests = []

	for (const product of products) {
		const test = await prisma.test.create({
			data: {
				productId: product.id,

				strength: 5 + Math.random() * 20,

				weight: 2 + Math.random() * 10,

				width: 200 + Math.random() * 300,

				height: 50 + Math.random() * 200,

				depth: 100 + Math.random() * 300,
			},
		})

		tests.push(test)
	}

	/*
  ALERTS
  */

	for (const test of tests) {
		if (Math.random() < 0.25) {
			await prisma.alert.create({
				data: {
					testId: test.id,
					message: 'Quality violation detected',
					severity:
						Math.random() > 0.5
							? AlertSeverity.WARNING
							: AlertSeverity.CRITICAL,
				},
			})
		}
	}

	/*
  REPORTS
  */

	for (const batch of batches) {
		const testsCount = await prisma.test.count({
			where: {
				product: {
					batchId: batch.id,
				},
			},
		})

		const alertsCount = await prisma.alert.count({
			where: {
				test: {
					product: {
						batchId: batch.id,
					},
				},
			},
		})

		await prisma.report.create({
			data: {
				batchId: batch.id,

				summary: {
					totalTests: testsCount,
					violations: alertsCount,
					successRate:
						testsCount === 0
							? 0
							: ((testsCount - alertsCount) / testsCount) * 100,
				},
			},
		})
	}

	console.log('Database seeded successfully')
}

main()
	.catch(e => {
		console.error(e)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
