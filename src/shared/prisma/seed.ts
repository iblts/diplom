import { hashPassword } from '@/shared/lib/hash'
import { createTest } from '@/shared/services/test.service'
import 'dotenv/config'
import { prisma } from './client'

// ─── helpers ────────────────────────────────────────────────────────────────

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

// ─── reference data ──────────────────────────────────────────────────────────

async function seedReferenceData() {
	// roles & severities
	await Promise.all(
		['ADMIN', 'LABORATORY', 'CLIENT'].map(name =>
			prisma.role.upsert({
				where: { name },
				update: {},
				create: { name },
			}),
		),
	)

	await Promise.all(
		['WARNING', 'CRITICAL'].map(name =>
			prisma.alertSeverity.upsert({
				where: { name },
				update: {},
				create: { name },
			}),
		),
	)

	// ── measurement units ──────────────────────────────────────────────────────
	const [mpa, percent, celsius, kgm3, gcm3, millimeter, centimeter, meter] =
		await Promise.all([
			upsertUnit('Мегапаскаль', 'МПа'),
			upsertUnit('Процент', '%'),
			upsertUnit('Градус Цельсия', '°C'),
			upsertUnit('Килограмм на кубический метр', 'кг/м³'),
			upsertUnit('Грамм на кубический сантиметр', 'г/см³'),
			upsertUnit('Миллиметр', 'мм'),
			upsertUnit('Сантиметр', 'см'),
			upsertUnit('Метр', 'м'),
		])

	// ── ГОСТ ──────────────────────────────────────────────────────────────────
	const [
		gost9128,
		gost54400,
		gost10181,
		gost28570,
		gost13015,
		gost17608,
		gost6665,
		gost7473,
		gost26633,
	] = await Promise.all([
		prisma.gost.upsert({
			where: { code: 'ГОСТ 9128-2013' },
			update: {
				title: 'Смеси асфальтобетонные дорожные, аэродромные и асфальтобетон',
			},
			create: {
				code: 'ГОСТ 9128-2013',
				title: 'Смеси асфальтобетонные дорожные, аэродромные и асфальтобетон',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ Р 58952.1-2020' },
			update: {
				title:
					'Дороги автомобильные общего пользования. Асфальтобетон и смеси асфальтобетонные дорожные',
			},
			create: {
				code: 'ГОСТ Р 58952.1-2020',
				title:
					'Дороги автомобильные общего пользования. Асфальтобетон и смеси асфальтобетонные дорожные',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 10181-2014' },
			update: { title: 'Смеси бетонные. Методы испытаний' },
			create: {
				code: 'ГОСТ 10181-2014',
				title: 'Смеси бетонные. Методы испытаний',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 28570-2019' },
			update: {
				title:
					'Бетоны. Методы определения прочности по образцам, отобранным из конструкций',
			},
			create: {
				code: 'ГОСТ 28570-2019',
				title:
					'Бетоны. Методы определения прочности по образцам, отобранным из конструкций',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 13015-2012' },
			update: {
				title:
					'Изделия бетонные и железобетонные для строительства. Общие технические требования',
			},
			create: {
				code: 'ГОСТ 13015-2012',
				title:
					'Изделия бетонные и железобетонные для строительства. Общие технические требования',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 17608-2017' },
			update: {
				title: 'Камни бортовые бетонные и железобетонные. Технические условия',
			},
			create: {
				code: 'ГОСТ 17608-2017',
				title: 'Камни бортовые бетонные и железобетонные. Технические условия',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 6665-91' },
			update: {
				title: 'Камни бетонные и железобетонные бортовые. Технические условия',
			},
			create: {
				code: 'ГОСТ 6665-91',
				title: 'Камни бетонные и железобетонные бортовые. Технические условия',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 7473-2010' },
			update: { title: 'Смеси бетонные. Технические условия' },
			create: {
				code: 'ГОСТ 7473-2010',
				title: 'Смеси бетонные. Технические условия',
			},
		}),
		prisma.gost.upsert({
			where: { code: 'ГОСТ 26633-2015' },
			update: { title: 'Бетоны тяжёлые и мелкозернистые. Технические условия' },
			create: {
				code: 'ГОСТ 26633-2015',
				title: 'Бетоны тяжёлые и мелкозернистые. Технические условия',
			},
		}),
	])

	// ── material categories ───────────────────────────────────────────────────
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

	// ── material types — asphalt ───────────────────────────────────────────────
	const asphaltMix = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Асфальтобетонная смесь',
			},
		},
		update: {},
		create: { categoryId: asphaltCategory.id, name: 'Асфальтобетонная смесь' },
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
	const denseAsphalt = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Плотный асфальтобетон',
			},
		},
		update: {},
		create: { categoryId: asphaltCategory.id, name: 'Плотный асфальтобетон' },
	})
	const porousAsphalt = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Пористый асфальтобетон',
			},
		},
		update: {},
		create: { categoryId: asphaltCategory.id, name: 'Пористый асфальтобетон' },
	})
	const smaAsphalt = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Щебеночно-мастичный асфальтобетон',
			},
		},
		update: {},
		create: {
			categoryId: asphaltCategory.id,
			name: 'Щебеночно-мастичный асфальтобетон',
		},
	})
	const castAsphalt = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: asphaltCategory.id,
				name: 'Литой асфальтобетон',
			},
		},
		update: {},
		create: { categoryId: asphaltCategory.id, name: 'Литой асфальтобетон' },
	})

	// ── material types — concrete ──────────────────────────────────────────────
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
	const pavingTile = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Тротуарная плитка',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Тротуарная плитка' },
	})
	const curbStone = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Бордюрный камень',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Бордюрный камень' },
	})
	const foundationBlock = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Фундаментный блок ФБС',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Фундаментный блок ФБС' },
	})
	const wallBlock = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Стеновой блок',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Стеновой блок' },
	})
	const floorSlab = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Плита перекрытия',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Плита перекрытия' },
	})
	const lintel = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Перемычка железобетонная',
			},
		},
		update: {},
		create: {
			categoryId: concreteCategory.id,
			name: 'Перемычка железобетонная',
		},
	})
	const manholering = await prisma.materialType.upsert({
		where: {
			categoryId_name: {
				categoryId: concreteCategory.id,
				name: 'Колодезное кольцо',
			},
		},
		update: {},
		create: { categoryId: concreteCategory.id, name: 'Колодезное кольцо' },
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

	// ── test types & parameters — asphaltMix ─────────────────────────────────

	const asphaltDensityTest = await upsertTestType({
		name: 'Определение плотности смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltDensityTest.id,
		unitId: kgm3.id,
		name: 'Плотность',
		minValue: 2200,
		maxValue: 2500,
	})

	const asphaltTempTest = await upsertTestType({
		name: 'Контроль температуры смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltTempTest.id,
		unitId: celsius.id,
		name: 'Температура',
		minValue: 140,
		maxValue: 180,
	})

	const asphaltBitumenTest = await upsertTestType({
		name: 'Определение содержания битума',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltBitumenTest.id,
		unitId: percent.id,
		name: 'Содержание битума',
		minValue: 4.5,
		maxValue: 6.5,
	})

	const asphaltWaterSatMixTest = await upsertTestType({
		name: 'Водонасыщение смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltWaterSatMixTest.id,
		unitId: percent.id,
		name: 'Водонасыщение',
		minValue: 1.0,
		maxValue: 4.0,
	})

	const asphaltPorosityTest = await upsertTestType({
		name: 'Пористость минеральной части',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltPorosityTest.id,
		unitId: percent.id,
		name: 'Пористость минеральной части',
		minValue: null,
		maxValue: 20.0,
	})

	const asphaltGrainTest = await upsertTestType({
		name: 'Зерновой состав смеси',
		materialTypeId: asphaltMix.id,
		gostId: gost9128.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltGrainTest.id,
		unitId: percent.id,
		name: 'Остаток на сите 5 мм',
		minValue: 40,
		maxValue: 70,
	})

	// ── test types & parameters — asphaltConcrete ────────────────────────────

	const asphaltStrengthTest = await upsertTestType({
		name: 'Прочность при сжатии',
		materialTypeId: asphaltConcrete.id,
		gostId: gost54400.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltStrengthTest.id,
		unitId: mpa.id,
		name: 'Предел прочности при сжатии',
		minValue: 2.5,
		maxValue: null,
	})

	const asphaltWaterSatTest = await upsertTestType({
		name: 'Водонасыщение асфальтобетона',
		materialTypeId: asphaltConcrete.id,
		gostId: gost54400.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltWaterSatTest.id,
		unitId: percent.id,
		name: 'Водонасыщение',
		minValue: 1.0,
		maxValue: 4.0,
	})

	const asphaltAvgDensityTest = await upsertTestType({
		name: 'Средняя плотность асфальтобетона',
		materialTypeId: asphaltConcrete.id,
		gostId: gost54400.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltAvgDensityTest.id,
		unitId: kgm3.id,
		name: 'Средняя плотность',
		minValue: 2200,
		maxValue: 2500,
	})

	const asphaltCompactionTest = await upsertTestType({
		name: 'Коэффициент уплотнения',
		materialTypeId: asphaltConcrete.id,
		gostId: gost54400.id,
	})
	await upsertTestParameter({
		testTypeId: asphaltCompactionTest.id,
		unitId: percent.id,
		name: 'Коэффициент уплотнения',
		minValue: 98,
		maxValue: null,
	})

	// ── test types & parameters — concreteMix ────────────────────────────────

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

	const concreteRigidityTest = await upsertTestType({
		name: 'Жёсткость бетонной смеси',
		materialTypeId: concreteMix.id,
		gostId: gost10181.id,
	})
	await upsertTestParameter({
		testTypeId: concreteRigidityTest.id,
		unitId: centimeter.id,
		name: 'Жёсткость',
		minValue: null,
		maxValue: 150,
	})

	const concreteMixDensityTest = await upsertTestType({
		name: 'Плотность бетонной смеси',
		materialTypeId: concreteMix.id,
		gostId: gost10181.id,
	})
	await upsertTestParameter({
		testTypeId: concreteMixDensityTest.id,
		unitId: kgm3.id,
		name: 'Плотность смеси',
		minValue: 2200,
		maxValue: 2500,
	})

	const concreteMixTempTest = await upsertTestType({
		name: 'Температура бетонной смеси',
		materialTypeId: concreteMix.id,
		gostId: gost10181.id,
	})
	await upsertTestParameter({
		testTypeId: concreteMixTempTest.id,
		unitId: celsius.id,
		name: 'Температура',
		minValue: 5,
		maxValue: 30,
	})

	// ── test types & parameters — pavingTile ─────────────────────────────────

	const pavingStrengthTest = await upsertTestType({
		name: 'Прочность на сжатие (тротуарная плитка)',
		materialTypeId: pavingTile.id,
		gostId: gost26633.id,
	})
	await upsertTestParameter({
		testTypeId: pavingStrengthTest.id,
		unitId: mpa.id,
		name: 'Прочность на сжатие',
		minValue: 30,
		maxValue: null,
	})

	const pavingWaterAbsTest = await upsertTestType({
		name: 'Водопоглощение (тротуарная плитка)',
		materialTypeId: pavingTile.id,
		gostId: gost26633.id,
	})
	await upsertTestParameter({
		testTypeId: pavingWaterAbsTest.id,
		unitId: percent.id,
		name: 'Водопоглощение',
		minValue: null,
		maxValue: 6.0,
	})

	const pavingLengthDeviationTest = await upsertTestType({
		name: 'Геометрия тротуарной плитки',
		materialTypeId: pavingTile.id,
		gostId: gost26633.id,
	})
	await upsertTestParameter({
		testTypeId: pavingLengthDeviationTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по длине',
		minValue: -2,
		maxValue: 2,
	})
	await upsertTestParameter({
		testTypeId: pavingLengthDeviationTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по ширине',
		minValue: -2,
		maxValue: 2,
	})
	await upsertTestParameter({
		testTypeId: pavingLengthDeviationTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по толщине',
		minValue: -3,
		maxValue: 3,
	})

	// ── test types & parameters — curbStone ──────────────────────────────────

	const curbStrengthTest = await upsertTestType({
		name: 'Прочность на сжатие (бордюрный камень)',
		materialTypeId: curbStone.id,
		gostId: gost17608.id,
	})
	await upsertTestParameter({
		testTypeId: curbStrengthTest.id,
		unitId: mpa.id,
		name: 'Прочность на сжатие',
		minValue: 30,
		maxValue: null,
	})

	const curbWaterAbsTest = await upsertTestType({
		name: 'Водопоглощение (бордюрный камень)',
		materialTypeId: curbStone.id,
		gostId: gost17608.id,
	})
	await upsertTestParameter({
		testTypeId: curbWaterAbsTest.id,
		unitId: percent.id,
		name: 'Водопоглощение',
		minValue: null,
		maxValue: 6.0,
	})

	const curbGeometryTest = await upsertTestType({
		name: 'Геометрия бордюрного камня',
		materialTypeId: curbStone.id,
		gostId: gost17608.id,
	})
	await upsertTestParameter({
		testTypeId: curbGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по длине',
		minValue: -5,
		maxValue: 5,
	})
	await upsertTestParameter({
		testTypeId: curbGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по высоте',
		minValue: -4,
		maxValue: 4,
	})

	// ── test types & parameters — foundationBlock (ФБС) ──────────────────────

	const fbsStrengthTest = await upsertTestType({
		name: 'Прочность бетона ФБС',
		materialTypeId: foundationBlock.id,
		gostId: gost28570.id,
	})
	await upsertTestParameter({
		testTypeId: fbsStrengthTest.id,
		unitId: mpa.id,
		name: 'Прочность бетона',
		minValue: 15,
		maxValue: null,
	})

	const fbsGeometryTest = await upsertTestType({
		name: 'Геометрия ФБС',
		materialTypeId: foundationBlock.id,
		gostId: gost13015.id,
	})
	await upsertTestParameter({
		testTypeId: fbsGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по длине',
		minValue: -6,
		maxValue: 6,
	})
	await upsertTestParameter({
		testTypeId: fbsGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по ширине',
		minValue: -5,
		maxValue: 5,
	})
	await upsertTestParameter({
		testTypeId: fbsGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по высоте',
		minValue: -5,
		maxValue: 5,
	})

	// ── test types & parameters — floorSlab ──────────────────────────────────

	const floorSlabStrengthTest = await upsertTestType({
		name: 'Прочность бетона плиты перекрытия',
		materialTypeId: floorSlab.id,
		gostId: gost28570.id,
	})
	await upsertTestParameter({
		testTypeId: floorSlabStrengthTest.id,
		unitId: mpa.id,
		name: 'Прочность бетона',
		minValue: 20,
		maxValue: null,
	})

	const floorSlabGeometryTest = await upsertTestType({
		name: 'Геометрия плиты перекрытия',
		materialTypeId: floorSlab.id,
		gostId: gost13015.id,
	})
	await upsertTestParameter({
		testTypeId: floorSlabGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по длине',
		minValue: -8,
		maxValue: 8,
	})
	await upsertTestParameter({
		testTypeId: floorSlabGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по ширине',
		minValue: -5,
		maxValue: 5,
	})
	await upsertTestParameter({
		testTypeId: floorSlabGeometryTest.id,
		unitId: millimeter.id,
		name: 'Отклонение по толщине',
		minValue: -5,
		maxValue: 5,
	})

	// ── legacy: reinforcedConcrete (общий тип) ────────────────────────────────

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
		// asphalt
		asphaltMix,
		asphaltConcrete,
		denseAsphalt,
		porousAsphalt,
		smaAsphalt,
		castAsphalt,
		// concrete
		concreteMix,
		pavingTile,
		curbStone,
		foundationBlock,
		wallBlock,
		floorSlab,
		lintel,
		manholering,
		reinforcedConcrete,
		// tests — asphaltMix
		asphaltDensityTest,
		asphaltTempTest,
		asphaltBitumenTest,
		asphaltWaterSatMixTest,
		// tests — asphaltConcrete
		asphaltStrengthTest,
		asphaltWaterSatTest,
		asphaltAvgDensityTest,
		asphaltCompactionTest,
		// tests — concreteMix
		concreteMobility,
		concreteMixDensityTest,
		concreteMixTempTest,
		// tests — pavingTile
		pavingStrengthTest,
		pavingLengthDeviationTest,
		// tests — curbStone
		curbStrengthTest,
		curbGeometryTest,
		// tests — foundationBlock
		fbsStrengthTest,
		fbsGeometryTest,
		// tests — floorSlab
		floorSlabStrengthTest,
		floorSlabGeometryTest,
		// legacy
		concreteStrength,
	}
}

// ─── example data ────────────────────────────────────────────────────────────

async function seedExamples(
	data: Awaited<ReturnType<typeof seedReferenceData>>,
) {
	// ── raw materials ─────────────────────────────────────────────────────────
	const [
		granite520,
		granite2040,
		limestoneGravel,
		graniteScreenings,
		mineralPowder,
		bitumen6090,
		bitumen90130,
		sandQuarry,
		sandRiver,
		cementM400,
		cementM500,
		water,
		plasticizer,
		superplasticizer,
		rebarA400,
		rebarA500,
	] = await Promise.all([
		prisma.rawMaterial.upsert({
			where: { name: 'Щебень гранитный 5-20' },
			update: {},
			create: { name: 'Щебень гранитный 5-20' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Щебень гранитный 20-40' },
			update: {},
			create: { name: 'Щебень гранитный 20-40' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Щебень известняковый' },
			update: {},
			create: { name: 'Щебень известняковый' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Гранитный отсев' },
			update: {},
			create: { name: 'Гранитный отсев' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Минеральный порошок' },
			update: {},
			create: { name: 'Минеральный порошок' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Битум БНД 60/90' },
			update: {},
			create: { name: 'Битум БНД 60/90' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Битум БНД 90/130' },
			update: {},
			create: { name: 'Битум БНД 90/130' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Песок карьерный' },
			update: {},
			create: { name: 'Песок карьерный' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Песок речной' },
			update: {},
			create: { name: 'Песок речной' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Цемент М400' },
			update: {},
			create: { name: 'Цемент М400' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Цемент М500' },
			update: {},
			create: { name: 'Цемент М500' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Вода техническая' },
			update: {},
			create: { name: 'Вода техническая' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Пластификатор С-3' },
			update: {},
			create: { name: 'Пластификатор С-3' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Суперпластификатор' },
			update: {},
			create: { name: 'Суперпластификатор' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Арматура А400' },
			update: {},
			create: { name: 'Арматура А400' },
		}),
		prisma.rawMaterial.upsert({
			where: { name: 'Арматура А500С' },
			update: {},
			create: { name: 'Арматура А500С' },
		}),
	])

	// ── batches ───────────────────────────────────────────────────────────────
	const asphaltBatch1 = await getOrCreateBatch(
		bitumen6090.id,
		new Date('2026-04-10T00:00:00.000Z'),
	)
	const asphaltBatch2 = await getOrCreateBatch(
		bitumen6090.id,
		new Date('2026-04-15T00:00:00.000Z'),
	)
	const asphaltBatch3 = await getOrCreateBatch(
		bitumen90130.id,
		new Date('2026-04-20T00:00:00.000Z'),
	)

	const concreteBatch1 = await getOrCreateBatch(
		cementM400.id,
		new Date('2026-04-11T00:00:00.000Z'),
	)
	const concreteBatch2 = await getOrCreateBatch(
		cementM500.id,
		new Date('2026-04-16T00:00:00.000Z'),
	)

	const jbiBatch1 = await getOrCreateBatch(
		cementM500.id,
		new Date('2026-04-12T00:00:00.000Z'),
	)
	const jbiBatch2 = await getOrCreateBatch(
		cementM400.id,
		new Date('2026-04-18T00:00:00.000Z'),
	)

	// ── samples ───────────────────────────────────────────────────────────────

	// asphalt mix samples
	const absSample1 = await getOrCreateSample({
		name: 'АБС-001',
		batchId: asphaltBatch1.id,
		materialTypeId: data.asphaltMix.id,
	})
	const absSample2 = await getOrCreateSample({
		name: 'АБС-002',
		batchId: asphaltBatch2.id,
		materialTypeId: data.asphaltMix.id,
	})
	const absSample3 = await getOrCreateSample({
		name: 'АБС-003',
		batchId: asphaltBatch3.id,
		materialTypeId: data.asphaltMix.id,
	})

	// asphalt concrete samples
	const abcSample1 = await getOrCreateSample({
		name: 'АБ-001',
		batchId: asphaltBatch1.id,
		materialTypeId: data.asphaltConcrete.id,
	})
	const abcSample2 = await getOrCreateSample({
		name: 'АБ-002',
		batchId: asphaltBatch2.id,
		materialTypeId: data.asphaltConcrete.id,
	})

	// concrete mix samples
	const bsSample1 = await getOrCreateSample({
		name: 'БС-001',
		batchId: concreteBatch1.id,
		materialTypeId: data.concreteMix.id,
	})
	const bsSample2 = await getOrCreateSample({
		name: 'БС-002',
		batchId: concreteBatch2.id,
		materialTypeId: data.concreteMix.id,
	})
	const bsSample3 = await getOrCreateSample({
		name: 'БС-003',
		batchId: concreteBatch2.id,
		materialTypeId: data.concreteMix.id,
	})

	// paving tile samples
	const plSample1 = await getOrCreateSample({
		name: 'ПЛ-001',
		batchId: jbiBatch1.id,
		materialTypeId: data.pavingTile.id,
	})
	const plSample2 = await getOrCreateSample({
		name: 'ПЛ-002',
		batchId: jbiBatch1.id,
		materialTypeId: data.pavingTile.id,
	})

	// curb stone samples
	const brdSample1 = await getOrCreateSample({
		name: 'БРД-001',
		batchId: jbiBatch2.id,
		materialTypeId: data.curbStone.id,
	})

	// foundation block samples
	const fbsSample1 = await getOrCreateSample({
		name: 'ФБС-001',
		batchId: jbiBatch1.id,
		materialTypeId: data.foundationBlock.id,
	})

	// floor slab samples
	const pbSample1 = await getOrCreateSample({
		name: 'ПБ-001',
		batchId: jbiBatch2.id,
		materialTypeId: data.floorSlab.id,
	})

	// helper: create test only once
	async function createOnce(
		sampleId: number,
		testTypeId: number,
		values: number[],
	) {
		if (await prisma.test.findFirst({ where: { sampleId, testTypeId } })) return

		const parameters = await prisma.testParameter.findMany({
			where: { testTypeId },
		})

		await createTest({
			sampleId,
			testTypeId,
			results: parameters.map((parameter, index) => ({
				parameterId: parameter.id,
				value: values[index] ?? values[0],
			})),
		})
	}

	// ── asphalt mix tests ─────────────────────────────────────────────────────

	// АБС-001: density OK (2350), temperature OK (155), bitumen OK (5.2)
	await createOnce(absSample1.id, data.asphaltDensityTest.id, [2350])
	await createOnce(absSample1.id, data.asphaltTempTest.id, [155])
	await createOnce(absSample1.id, data.asphaltBitumenTest.id, [5.2])
	await createOnce(absSample1.id, data.asphaltWaterSatMixTest.id, [2.5])

	// АБС-002: temperature FAIL (120 < 140) → Alert
	await createOnce(absSample2.id, data.asphaltDensityTest.id, [2410])
	await createOnce(absSample2.id, data.asphaltTempTest.id, [120])
	await createOnce(absSample2.id, data.asphaltBitumenTest.id, [5.8])

	// АБС-003: density FAIL (2100 < 2200) → Alert; bitumen FAIL (7.0 > 6.5) → Alert
	await createOnce(absSample3.id, data.asphaltDensityTest.id, [2100])
	await createOnce(absSample3.id, data.asphaltTempTest.id, [160])
	await createOnce(absSample3.id, data.asphaltBitumenTest.id, [7.0])

	// ── asphalt concrete tests ────────────────────────────────────────────────

	// АБ-001: strength OK (3.2), water sat OK (2.8), avg density OK (2350)
	await createOnce(abcSample1.id, data.asphaltStrengthTest.id, [3.2])
	await createOnce(abcSample1.id, data.asphaltWaterSatTest.id, [2.8])
	await createOnce(abcSample1.id, data.asphaltAvgDensityTest.id, [2350])
	await createOnce(abcSample1.id, data.asphaltCompactionTest.id, [99])

	// АБ-002: strength FAIL (1.8 < 2.5) → Alert; compaction FAIL (96 < 98) → Alert
	await createOnce(abcSample2.id, data.asphaltStrengthTest.id, [1.8])
	await createOnce(abcSample2.id, data.asphaltWaterSatTest.id, [3.0])
	await createOnce(abcSample2.id, data.asphaltAvgDensityTest.id, [2280])
	await createOnce(abcSample2.id, data.asphaltCompactionTest.id, [96])

	// ── concrete mix tests ────────────────────────────────────────────────────

	// БС-001: mobility OK (12), density OK (2350), temp OK (20)
	await createOnce(bsSample1.id, data.concreteMobility.id, [12])
	await createOnce(bsSample1.id, data.concreteMixDensityTest.id, [2350])
	await createOnce(bsSample1.id, data.concreteMixTempTest.id, [20])

	// БС-002: mobility FAIL (3 < 5) → Alert
	await createOnce(bsSample2.id, data.concreteMobility.id, [3])
	await createOnce(bsSample2.id, data.concreteMixDensityTest.id, [2300])
	await createOnce(bsSample2.id, data.concreteMixTempTest.id, [18])

	// БС-003: temp FAIL (35 > 30) → Alert; density OK (2420)
	await createOnce(bsSample3.id, data.concreteMobility.id, [10])
	await createOnce(bsSample3.id, data.concreteMixDensityTest.id, [2420])
	await createOnce(bsSample3.id, data.concreteMixTempTest.id, [35])

	// ── paving tile tests ─────────────────────────────────────────────────────

	// ПЛ-001: strength OK (38), water abs OK (4.5), geometry OK (0, 0, 1)
	await createOnce(plSample1.id, data.pavingStrengthTest.id, [38])
	await createOnce(plSample1.id, data.pavingLengthDeviationTest.id, [0, 0, 1])

	// ПЛ-002: strength FAIL (22 < 30) → Alert; geometry: length FAIL (3 > 2) → Alert
	await createOnce(plSample2.id, data.pavingStrengthTest.id, [22])
	await createOnce(plSample2.id, data.pavingLengthDeviationTest.id, [3, 1, 2])

	// ── curb stone tests ──────────────────────────────────────────────────────

	// БРД-001: strength OK (35), geometry OK (2, -1)
	await createOnce(brdSample1.id, data.curbStrengthTest.id, [35])
	await createOnce(brdSample1.id, data.curbGeometryTest.id, [2, -1])

	// ── foundation block tests ────────────────────────────────────────────────

	// ФБС-001: strength OK (18), geometry: height FAIL (7 > 5) → Alert
	await createOnce(fbsSample1.id, data.fbsStrengthTest.id, [18])
	await createOnce(fbsSample1.id, data.fbsGeometryTest.id, [4, 3, 7])

	// ── floor slab tests ──────────────────────────────────────────────────────

	// ПБ-001: strength FAIL (17 < 20) → Alert; geometry OK (5, 3, -4)
	await createOnce(pbSample1.id, data.floorSlabStrengthTest.id, [17])
	await createOnce(pbSample1.id, data.floorSlabGeometryTest.id, [5, 3, -4])
}

// ─── users ───────────────────────────────────────────────────────────────────

async function seedUsers() {
	const [adminRole, labRole, clientRole] = await Promise.all([
		prisma.role.findUniqueOrThrow({ where: { name: 'ADMIN' } }),
		prisma.role.findUniqueOrThrow({ where: { name: 'LABORATORY' } }),
		prisma.role.findUniqueOrThrow({ where: { name: 'CLIENT' } }),
	])

	await prisma.user.upsert({
		where: { email: 'admin@test.com' },
		update: { name: 'Администратор', roleId: adminRole.id },
		create: {
			email: 'admin@test.com',
			password: await hashPassword('admin123'),
			name: 'Администратор',
			roleId: adminRole.id,
		},
	})

	await prisma.user.upsert({
		where: { email: 'lab@test.com' },
		update: { name: 'Лаборант', roleId: labRole.id },
		create: {
			email: 'lab@test.com',
			password: await hashPassword('lab123'),
			name: 'Лаборант',
			roleId: labRole.id,
		},
	})

	await prisma.user.upsert({
		where: { email: 'client@test.com' },
		update: { name: 'Клиент', roleId: clientRole.id },
		create: {
			email: 'client@test.com',
			password: await hashPassword('client123'),
			name: 'Клиент',
			roleId: clientRole.id,
		},
	})
}

// ─── main ────────────────────────────────────────────────────────────────────

async function main() {
	// Full DB reset — all tables, restarting sequences, cascading FK constraints
	await prisma.$executeRawUnsafe(`
		TRUNCATE TABLE
			"Alert",
			"TestResult",
			"Test",
			"Sample",
			"Batch",
			"RawMaterial",
			"Normative",
			"TestParameter",
			"TestType",
			"MaterialType",
			"MaterialCategory",
			"Gost",
			"MeasurementUnit",
			"User",
			"Role",
			"AlertSeverity"
		RESTART IDENTITY CASCADE
	`)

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
