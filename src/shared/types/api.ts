import type {
	Alert,
	Batch,
	Gost,
	MaterialCategory,
	MaterialType,
	MeasurementUnit,
	Normative,
	Report,
	Sample,
	Test,
	TestParameter,
	TestResult,
	TestType,
} from '@/shared/prisma/generated/client'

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
