import type { FormatOutput, IndentSize, IndentType } from '@interfaces/json.interface'
import xmlFormat from 'xml-formatter'

export function formatXml(input: string, indentType: IndentType, indentSize: IndentSize): FormatOutput {
	const trimmed = input.trim()
	if (!trimmed) {
		return {
			data: '',
		}
	}
	try {
		const indentation = indentType === 'Tabs' ? '\t' : ' '.repeat(indentSize)
		return {
			data: xmlFormat(trimmed, {
				indentation,
				collapseContent: true,
			}),
		}
	} catch (err) {
		return {
			data: '',
			error: err instanceof Error ? err.message : `${err}`,
		}
	}
}
