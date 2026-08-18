import type { FormatOutput, IndentSize, IndentType } from '@interfaces/json.interface'

export const formatJson = (value: string, indentType: IndentType, indentSize: IndentSize): FormatOutput => {
	if (!value.trim()) {
		return { data: '' }
	}
	try {
		const indent = indentType === 'Tabs' ? '\t' : indentSize
		return {
			data: JSON.stringify(JSON.parse(value), null, indent),
		}
	} catch (err) {
		return {
			data: '',
			error: err instanceof Error ? err.message : `${err}`,
		}
	}
}
