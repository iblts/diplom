import { hashPassword } from '@/shared/lib/hash'
import { createTest } from '@/shared/services/test.service'
import 'dotenv/config'
import { prisma } from './client'

async function upsertUnit(name: string, symbol: string) {
	return prisma.measurementUnit.upsert({
		where: { symbol },
		update: { name },
		create: { name, symbol },
	})
}

async function upsertTestParameter(data: {
	testTypeId: number
	unitId: number
	name: string
	minValue?: number | null
	maxValue?: number | null
}) {
	const parameter = await prisma.testParameter.upsert({
		where: {
			testTypeId_name: {
				testTypeId: data.testTypeId,
				name: data.name,
			},
		},
		update: { unitId: data.unitId },
		create: {
			testTypeId: data.testTypeId,
			unitId: data.unitId,
			name: data.name,
		},
	})

	await prisma.normative.upsert({
		where: { parameterId: parameter.id },
		update: {
			minValue: data.minValue ?? null,
			maxValue: data.maxValue ?? null,
		},
		create: {
			parameterId: parameter.id,
			minValue: data.minValue ?? null,
			maxValue: data.maxValue ?? null,
		},
	})

	return parameter
}

async function upsertTestType(data: {
	materialTypeId: number
	gostId: number
	name: string
}) {
	return prisma.testType.upsert({
		where: {
			materialTypeId_name: {
				materialTypeId: data.materialTypeId,
				name: data.name,
			},
		},
		update: { gostId: data.gostId },
		create: data,
	})
}

async function getOrCreateBatch(rawMaterialId: number, productionDate: Date) {
	const batch = await prisma.batch.findFirst({
		where: { rawMaterialId, productionDate },
	})

	return (
		batch ??
		prisma.batch.create({
			data: { rawMaterialId, productionDate },
		})
	)
}

async function getOrCreateSample(data: {
	batchId: number
	materialTypeId: number
	name: string
}) {
	const sample = await prisma.sample.findFirst({
		where: {
			batchId: data.batchId,
			materialTypeId: data.materialTypeId,
			name: data.name,
		},
	})

	return sample ?? prisma.sample.create({ data })
}

async function seedReferenceData() {
	await Promise.all(
		['ADMIN', 'LABORATORY', 'CLIENT'].map(name =>
			prisma.role.upsert({
				where: { name },
				update: {},
				create: { name },
			})
		)
	)

	await Promise.all(
		['WARNING', 'CRITICAL'].map(name =>
			prisma.alertSeverity.upsert({
				where: { name },
				update: {},
				create: { name },
			})
		)
	)

	const [mpa, percent, celsius, density, millimeter, centimeter] =
		await Promise.all([
			upsertUnit('Мегапаскаль', 'МПа'),
			upsertUnit('Процент', '%'),
			upsertUnit('Градус Цельсия', '°C'),
			upsertUnit('Килограмм на кубический метр', 'кг/м³'),
			upsertUnit('Миллиметр', 'мм'),
			upsertUnit('Сантиметр', 'см'),
		])

	const [gost9128, gost54400, gost10181, gost28570, gost13015] =
		await Promise.all([
			prisma.gost.upsert({
				where: { code: 'ГОСТ 9128' },
				update: { title: 'Смеси асфальтобетонные' },
				create: { code: 'ГОСТ 9128', title: 'Смеси асфальтобетонные' },
			}),
			prisma.gost.upsert({
				where: { code: 'ГОСТ 54400' },
				update: { title: 'Асфальтобетон дорожный' },
				create: { code: 'ГОСТ 54400', title: 'Асфальтобетон дорожный' },
			}),
			prisma.gost.upsert({
				where: { code: 'ГОСТ 10181' },
				update: { title: 'Смеси бетонные. Методы испытаний' },
				create: {
					code: 'ГОСТ 10181',
					title: 'Смеси бетонные. Методы испытаний',
				},
			}),
			prisma.gost.upsert({
				where: { code: 'ГОСТ 28570' },
				update: { title: 'Бетоны. Методы определения прочности' },
				create: {
					code: 'ГОСТ 28570',
					title: 'Бетоны. Методы определения прочности',
				},
			}),
			prisma.gost.upsert({
				where: { code: 'ГОСТ 13015' },
				update: { title: 'Изделия бетонные и железобетонные' },
				create: {
					code: 'ГОСТ 13015',
					title: 'Изделия бетонные и железобетонные',
				},
			}),
		])

	const asphaltCategory = await prisma.materialCategory.upsert({
		where: { name: 'Асфальтобетон' },
		update: {},
		create: { name: 'Асфальтобетон' },
	})
	const concreteCategory = await prisma.materialCategory.upsert({
		where: { name: 'Железобетон' },
		update: {},
		create: { name: 'Железобетон' },
	})

	const asphaltMix = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Асфальтобетонная смесь',
			},
		},
		update: {},
		create: {
			categoryId: asphaltCategory.id,
			name: 'Асфальтобетонная смесь',
		},
	})
	const asphaltConcrete = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Асфальтобетон',
			},
		},
		update: {},
		create: { categoryId: asphaltCategory.id, name: 'Асфальтобетон' },
	})
	const concreteMix = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Бетонная смесь',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Бетонная смесь' },
	})
	const reinforcedConcrete = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Железобетонные изделия (ЖБИ)',
			},
		},
		update: {},
		create: {
			categoryId: concreteCategory.id,
			name: 'Железобетонные изделия (ЖБИ)',
		},
	})

	const asphaltDensity = await upsertTestType({
		name: 'Определение плотности смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltDensity.id,
		unitId: density.id,
		name: 'Плотность',
		minValue: 2200,
		maxValue: 2500,
	})

	const asphaltTemperature = await upsertTestType({
		name: 'Контроль температуры смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltTemperature.id,
		unitId: celsius.id,
		name: 'Температура',
		minValue: 140,
		maxValue: 180,
	})

	const asphaltStrength = await upsertTestType({
		name: 'Прочность асфальтобетона',
		materialTypeId: asphaltConcrete.id,
		gostId: gost54400.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltStrength.id,
		unitId: mpa.id,
		name: 'Предел прочности при сжатии',
		minValue: 2.5,
		maxValue: null,
	})

	const concreteMobility = await upsertTestType({
		name: 'Подвижность бетонной смеси',
		materialTypeId: concreteMix.id,
		gostId: gost10181.id,
	})
	await upsertTestParameter({
		testTypeId: concreteMobility.id,
		unitId: centimeter.id,
		name: 'Осадка конуса',
		minValue: 5,
		maxValue: 20,
	})

	const concreteStrength = await upsertTestType({
		name: 'Прочность бетона в изделии',
		materialTypeId: reinforcedConcrete.id,
		gostId: gost28570.id,
	})
	await upsertTestParameter({
		testTypeId: concreteStrength.id,
		unitId: mpa.id,
		name: 'Прочность на сжатие',
		minValue: 30,
		maxValue: 60,
	})

	const geometry = await upsertTestType({
		name: 'Геометрические отклонения ЖБИ',
		materialTypeId: reinforcedConcrete.id,
		gostId: gost13015.id,
	})
	await upsertTestParameter({
		testTypeId: geometry.id,
		unitId: millimeter.id,
		name: 'Отклонение по длине',
		minValue: -5,
		maxValue: 5,
	})

	return {
		asphaltMix,
		asphaltDensity,
		concreteMix,
		concreteMobility,
		reinforcedConcrete,
		concreteStrength,
	}
}

async function seedExamples(
	data: Awaited<ReturnType<typeof seedReferenceData>>
) {
	const [granite, bitumen, cement] = await Promise.all([
		prisma.rawMaterial.upsert({
			where: { name: 'Гранитный щебень' },
			update: {},
			create: { name: 'Гранитный щебень' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Битум БНД 70/100' },
			update: {},
			create: { name: 'Битум БНД 70/100' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Цемент ПЦ500' },
			update: {},
			create: { name: 'Цемент ПЦ500' },
		}),
	])

	const asphaltBatch = await getOrCreateBatch(
		bitumen.id,
		new Date('2026-05-01T00:00:00.000Z')
	)
	const concreteBatch = await getOrCreateBatch(
		cement.id,
		new Date('2026-05-02T00:00:00.000Z')
	)
	await getOrCreateBatch(granite.id, new Date('2026-05-03T00:00:00.000Z'))

	const asphaltSample = await getOrCreateSample({
		name: 'АБС-001',
		batchId: asphaltBatch.id,
		materialTypeId: data.asphaltMix.id,
	})
	const concreteSample = await getOrCreateSample({
		name: 'БС-001',
		batchId: concreteBatch.id,
		materialTypeId: data.concreteMix.id,
	})
	const reinforcedSample = await getOrCreateSample({
		name: 'ЖБИ-001',
		batchId: concreteBatch.id,
		materialTypeId: data.reinforcedConcrete.id,
	})

	if (
		!(await prisma.test.findFirst({
			where: { sampleId: asphaltSample.id, testTypeId: data.asphaltDensity.id },
		}))
	) {
		const parameters = await prisma.testParameter.findMany({
			where: { testTypeId: data.asphaltDensity.id },
		})
		await createTest({
			sampleId: asphaltSample.id,
			testTypeId: data.asphaltDensity.id,
			results: parameters.map(parameter => ({
				parameterId: parameter.id,
				value: 2300,
			})),
		})
	}

	if (
		!(await prisma.test.findFirst({
			where: {
				sampleId: concreteSample.id,
				testTypeId: data.concreteMobility.id,
			},
		}))
	) {
		const parameters = await prisma.testParameter.findMany({
			where: { testTypeId: data.concreteMobility.id },
		})
		await createTest({
			sampleId: concreteSample.id,
			testTypeId: data.concreteMobility.id,
			results: parameters.map(parameter => ({
				parameterId: parameter.id,
				value: 18,
			})),
		})
	}

	if (
		!(await prisma.test.findFirst({
			where: {
				sampleId: reinforcedSample.id,
				testTypeId: data.concreteStrength.id,
			},
		}))
	) {
		const parameters = await prisma.testParameter.findMany({
			where: { testTypeId: data.concreteStrength.id },
		})
		await createTest({
			sampleId: reinforcedSample.id,
			testTypeId: data.concreteStrength.id,
			results: parameters.map(parameter => ({
				parameterId: parameter.id,
				value: 26,
			})),
		})
	}
}

async function seedUsers() {
	const adminRole = await prisma.role.findUniqueOrThrow({
		where: { name: 'ADMIN' },
	})

	await prisma.user.upsert({
		where: { email: 'admin@test.com' },
		update: {
			name: 'Администратор',
			roleId: adminRole.id,
		},
		create: {
			email: 'admin@test.com',
			password: await hashPassword('admin123'),
			name: 'Администратор',
			roleId: adminRole.id,
		},
	})
}

async function main() {
	const referenceData = await seedReferenceData()
	await seedUsers()
	await seedExamples(referenceData)
	console.log('Seed completed')
}

main()
	.catch(e => {
		console.error(e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
