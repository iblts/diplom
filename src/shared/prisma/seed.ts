import { prisma } from './client'

async function main() {
	console.log('Seeding database...')
	const roleAdmin = await prisma.role.upsert({
		where: { name: 'ADMIN' },
		update: {},
		create: { name: 'ADMIN' },
	})
	await prisma.role.upsert({
		where: { name: 'LABORATORY' },
		update: {},
		create: { name: 'LABORATORY' },
	})
	await prisma.role.upsert({
		where: { name: 'CLIENT' },
		update: {},
		create: { name: 'CLIENT' },
	})
	await prisma.user.upsert({
		where: { email: 'admin@lims.local' },
		update: {},
		create: {
			email: 'admin@lims.local',
			name: 'Администратор',
			password: 'changeme',
			roleId: roleAdmin.id,
		},
	})

	await prisma.alertSeverity.upsert({
		where: { name: 'ПРЕДУПРЕЖДЕНИЕ' },
		update: {},
		create: { name: 'ПРЕДУПРЕЖДЕНИЕ' },
	})
	await prisma.alertSeverity.upsert({
		where: { name: 'КРИТИЧЕСКИЙ' },
		update: {},
		create: { name: 'КРИТИЧЕСКИЙ' },
	})

	const megapascal = await prisma.measurementUnit.upsert({
		where: { symbol: 'МПа' },
		update: {},
		create: { name: 'Мегапаскаль', symbol: 'МПа' },
	})
	const percent = await prisma.measurementUnit.upsert({
		where: { symbol: '%' },
		update: {},
		create: { name: 'Процент', symbol: '%' },
	})
	const gcm3 = await prisma.measurementUnit.upsert({
		where: { symbol: 'г/см³' },
		update: {},
		create: { name: 'Плотность', symbol: 'г/см³' },
	})

	const asphaltCategory = await prisma.materialCategory.upsert({
		where: { name: 'АСФАЛЬТОБЕТОН' },
		update: {},
		create: { name: 'АСФАЛЬТОБЕТОН' },
	})
	const reinforcedCategory = await prisma.materialCategory.upsert({
		where: { name: 'ЖЕЛЕЗОБЕТОН' },
		update: {},
		create: { name: 'ЖЕЛЕЗОБЕТОН' },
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
				categoryId: reinforcedCategory.id,
				name: 'Бетонная смесь',
			},
		},
		update: {},
		create: { categoryId: reinforcedCategory.id, name: 'Бетонная смесь' },
	})
	const rccProduct = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: reinforcedCategory.id,
				name: 'Железобетонные изделия (ЖБИ)',
			},
		},
		update: {},
		create: {
			categoryId: reinforcedCategory.id,
			name: 'Железобетонные изделия (ЖБИ)',
		},
	})

	const gostAsphalt = await prisma.gost.upsert({
		where: { code: 'ГОСТ 9128-2013' },
		update: {},
		create: { code: 'ГОСТ 9128-2013', title: 'Смеси асфальтобетонные' },
	})
	const gostConcrete = await prisma.gost.upsert({
		where: { code: 'ГОСТ 10180-2012' },
		update: {},
		create: { code: 'ГОСТ 10180-2012', title: 'Бетоны. Методы определения прочности' },
	})

	const asphaltStrengthTest = await prisma.testType.upsert({
		where: {
			materialTypeId_name: { materialTypeId: asphaltConcrete.id, name: 'Прочность при сжатии' },
		},
		update: { gostId: gostAsphalt.id },
		create: {
			materialTypeId: asphaltConcrete.id,
			gostId: gostAsphalt.id,
			name: 'Прочность при сжатии',
		},
	})
	const asphaltDensityTest = await prisma.testType.upsert({
		where: {
			materialTypeId_name: { materialTypeId: asphaltMix.id, name: 'Средняя плотность' },
		},
		update: { gostId: gostAsphalt.id },
		create: {
			materialTypeId: asphaltMix.id,
			gostId: gostAsphalt.id,
			name: 'Средняя плотность',
		},
	})
	const concreteStrengthTest = await prisma.testType.upsert({
		where: {
			materialTypeId_name: { materialTypeId: rccProduct.id, name: 'Прочность бетона' },
		},
		update: { gostId: gostConcrete.id },
		create: {
			materialTypeId: rccProduct.id,
			gostId: gostConcrete.id,
			name: 'Прочность бетона',
		},
	})
	const concreteAirTest = await prisma.testType.upsert({
		where: {
			materialTypeId_name: { materialTypeId: concreteMix.id, name: 'Воздухововлечение' },
		},
		update: { gostId: gostConcrete.id },
		create: {
			materialTypeId: concreteMix.id,
			gostId: gostConcrete.id,
			name: 'Воздухововлечение',
		},
	})

	const parameters = [
		{ testTypeId: asphaltStrengthTest.id, unitId: megapascal.id, name: 'Прочность', min: 4.5, max: null },
		{ testTypeId: asphaltDensityTest.id, unitId: gcm3.id, name: 'Плотность', min: 2.2, max: 2.6 },
		{ testTypeId: concreteStrengthTest.id, unitId: megapascal.id, name: 'Класс прочности', min: 25, max: null },
		{ testTypeId: concreteAirTest.id, unitId: percent.id, name: 'Содержание воздуха', min: 3, max: 8 },
	]
	for (const parameter of parameters) {
		const created = await prisma.testParameter.upsert({
			where: {
				testTypeId_name: {
					testTypeId: parameter.testTypeId,
					name: parameter.name,
				},
			},
			update: { unitId: parameter.unitId },
			create: {
				testTypeId: parameter.testTypeId,
				unitId: parameter.unitId,
				name: parameter.name,
			},
		})
		await prisma.normative.upsert({
			where: { parameterId: created.id },
			update: { minValue: parameter.min, maxValue: parameter.max },
			create: {
				parameterId: created.id,
				minValue: parameter.min,
				maxValue: parameter.max,
			},
		})
	}

	const rawMaterial = await prisma.rawMaterial.upsert({
		where: { name: 'Щебень гранитный' },
		update: {},
		create: { name: 'Щебень гранитный' },
	})
	const batch = await prisma.batch.create({
		data: {
			rawMaterialId: rawMaterial.id,
			productionDate: new Date(),
		},
	})
	await prisma.sample.createMany({
		data: [
			{
				batchId: batch.id,
				materialTypeId: asphaltConcrete.id,
				name: 'Образец А-1',
			},
			{
				batchId: batch.id,
				materialTypeId: rccProduct.id,
				name: 'Образец Ж-1',
			},
		],
	})

	console.log('Database seeded successfully')
}

main()
	.catch(e => {
		console.error(e)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
