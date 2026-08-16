import { Service } from '@angular/core'
import type { Format, Indent } from '@interfaces/json.interface'

@Service()
export class FormatStorage {
	saveIndent(indent: Indent): void {
		localStorage.setItem('indent', JSON.stringify(indent))
	}

	restoreIndent(): Indent | null {
		return JSON.parse(localStorage.getItem('indent') ?? 'null') as Indent
	}

	saveFormat(format: Format): void {
		localStorage.setItem('format', format)
	}

	restoreFormat(): Format | null {
		return localStorage.getItem('format') as Format
	}
}
