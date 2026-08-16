import { IndentSize, IndentType } from '@interfaces/json.interface'
import { FormatOutput } from './format-json'
import xmlFormat from 'xml-formatter'

export function formatXml(input: string, indentType: IndentType, indentSize: IndentSize): FormatOutput {
	const trimmed = input.trim()
	if (!trimmed) {
		return {
			data: '',
		}
	}
	const resultXml = xmlFormat(trimmed, {
		indentation: indentType === 'Tabs' ? '\t' : ' '.repeat(indentSize),
		collapseContent: true,
	})
	return {
		data: resultXml,
	}
}
