import { prisma } from '@/shared/prisma/client'

export async function getMaterialCategories() {
	return prisma.materialCategory.findMany({
		include: {
			materialTypes: true,
		},
		orderBy: { name: 'asc' },
	})
}

export async function createMaterialCategory(name: string) {
	return prisma.materialCategory.create({ data: { name } })
}

export async function getMaterialTypes(categoryId?: number) {
	return prisma.materialType.findMany({
		where: categoryId ? { categoryId } : undefined,
		include: {
			category: true,
		},
		orderBy: { name: 'asc' },
	})
}

export async function createMaterialType(categoryId: number, name: string) {
	return prisma.materialType.create({
		data: {
			categoryId,
			name,
		},
	})
}

export async function getTestTypes(materialTypeId?: number) {
	return prisma.testType.findMany({
		where: materialTypeId ? { materialTypeId } : undefined,
		include: {
			gost: true,
			materialType: true,
		},
		orderBy: { name: 'asc' },
	})
}

export async function createTestType(data: {
	materialTypeId: number
	gostId: number
	name: string
}) {
	return prisma.testType.create({ data })
}

export async function getTestParameters(testTypeId?: number) {
	return prisma.testParameter.findMany({
		where: testTypeId ? { testTypeId } : undefined,
		include: {
			unit: true,
			normative: true,
			testType: true,
		},
		orderBy: { name: 'asc' },
	})
}

export async function createTestParameter(data: {
	testTypeId: number
	unitId: number
	name: string
	normative?: {
		minValue?: number | null
		maxValue?: number | null
	}
}) {
	return prisma.testParameter.create({
		data: {
			testTypeId: data.testTypeId,
			unitId: data.unitId,
			name: data.name,
			normative: data.normative
				? {
						create: {
							minValue: data.normative.minValue ?? null,
							maxValue: data.normative.maxValue ?? null,
						},
					}
				: undefined,
		},
		include: {
			unit: true,
			normative: true,
		},
	})
}

export async function getRawMaterials(query?: string | null) {
	return prisma.rawMaterial.findMany({
		where: query
			? {
					name: {
						contains: query,
						mode: 'insensitive',
					},
				}
			: undefined,
		orderBy: { name: 'asc' },
	})
}
