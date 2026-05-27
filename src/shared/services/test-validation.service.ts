export function validateByNormative(
	value: number,
	normative?: { minValue: number | null; maxValue: number | null } | null
) {
	if (!normative) return true
	if (normative.minValue !== null && value < normative.minValue) return false
	if (normative.maxValue !== null && value > normative.maxValue) return false
	return true
}
