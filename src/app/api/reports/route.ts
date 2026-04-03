import { ok } from '@/shared/api/response'
import { generateReportSchema } from '@/shared/api/schemas/report.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { generateReport } from '@/shared/services/report.service'

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, generateReportSchema)

	const report = await generateReport(data.batchId)

	return ok(report)
})
