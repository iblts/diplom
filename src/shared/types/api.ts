import type {
	Alert,
	Batch,
	Gost,
	MaterialCategory as PrismaMaterialCategory,
	MaterialType as PrismaMaterialType,
	MeasurementUnit as PrismaMeasurementUnit,
	Normative as PrismaNormative,
	Report,
	Sample as PrismaSample,
	Test as PrismaTest,
	TestParameter as PrismaTestParameter,
	TestResult as PrismaTestResult,
	TestType as PrismaTestType,
} from '@/shared/prisma/generated/client'

export type MaterialCategory = PrismaMaterialCategory
export type MaterialType = PrismaMaterialType
export type MeasurementUnit = PrismaMeasurementUnit
export type Normative = PrismaNormative
export type Sample = PrismaSample
export type Test = PrismaTest
export type TestParameter = PrismaTestParameter
export type TestResult = PrismaTestResult
export type TestType = PrismaTestType

export type MaterialCategoryWithTypes = MaterialCategory & {
	materialTypes: MaterialType[]
}

export type MaterialTypeWithCategory = MaterialType & {
	category: MaterialCategory
}

export type TestParameterWithNormative = TestParameter & {
	unit: MeasurementUnit
	normative: Normative | null
}

export type TestTypeWithGost = TestType & {
	gost: Gost
	materialType: MaterialType
	parameters?: TestParameterWithNormative[]
}

export type SampleWithMaterialType = Sample & {
	materialType: MaterialTypeWithCategory
}

export type FullTestResult = TestResult & {
	parameter: TestParameter & {
		unit: MeasurementUnit
		normative: Normative | null
	}
}

export type FullTest = Test & {
	testType: TestType & {
		gost: Gost
	}
	results: FullTestResult[]
	alerts: (Alert & {
		severity: {
			id: number
			name: string
		}
	})[]
}

export type FullSample = Sample & {
	materialType: MaterialType & {
		category: MaterialCategory
	}
	tests: FullTest[]
}

export type FullBatch = Batch & {
	rawMaterial: {
		id: number
		name: string
	}
	samples: FullSample[]
	reports: Report[]
}

export type DashboardAnalytics = {
	tests: number
	alerts: number
	successRate: number
	batches: FullBatch[]
}

export type ReportRow = {
	parameter: string
	unit: string
	gost: string
	normative: {
		min: number | null
		max: number | null
	}
	actual: number
	deviation: number | null
	isPassed: boolean
}

export type ReportSummary = {
	batchId: number
	rawMaterial: string
	totalParameters: number
	violations: number
	successRate: number
	rows: ReportRow[]
}

export type GeneratedReport = Omit<Report, 'summary'> & {
	summary: ReportSummary
}
