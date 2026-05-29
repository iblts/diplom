export type NormativeRange = {
	minValue: number | null
	maxValue: number | null
}

export function isValueWithinNormative(
	value: number,
	normative?: NormativeRange | null
) {
	if (!normative) return true
	if (normative.minValue !== null && value < normative.minValue) return false
	if (normative.maxValue !== null && value > normative.maxValue) return false
	return true
}

export function getNormativeDeviation(
	value: number,
	normative?: NormativeRange | null
) {
	if (!normative) return null
	if (normative.minValue !== null && value < normative.minValue) {
		return value - normative.minValue
	}
	if (normative.maxValue !== null && value > normative.maxValue) {
		return value - normative.maxValue
	}
	return null
}

export function formatNormative(normative?: NormativeRange | null) {
	if (!normative) return 'не задана'
	return `${normative.minValue ?? '-∞'}-${normative.maxValue ?? '+∞'}`
}
