import type { FullBatch } from '@/shared/types/api'

export function calcBatchSuccessRate(batch: FullBatch) {
	const tests = batch.products.flatMap(p => p.tests)

	if (!tests.length) return 0

	const failedTests = tests.filter(test => test.alerts?.length > 0).length

	console.log(batch, tests)

	const successTests = tests.length - failedTests

	return (successTests / tests.length) * 100
}
