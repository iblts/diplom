import type { FullBatch } from '@/shared/types/api'

export function calcBatchSuccessRate(batch: FullBatch) {
	const tests = batch.samples.flatMap(sample => sample.tests)

	if (!tests.length) return 0

	const failedTests = tests.filter(test => test.alerts?.length > 0).length

	const successTests = tests.length - failedTests

	return +((successTests / tests.length) * 100).toFixed(2)
}
