import { Component, computed, effect, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { InputToolbarComponent } from '@components/input-toolbar/input-toolbar.component'
import { OutputToolbarComponent } from '@components/output-toolbar'
import copy from '@func/copy'
import download from '@func/download'
import { formatJson } from '@func/format-json'
import { isEqual } from '@func/is-equal'
import type { Format, IndentSize, IndentType } from '@interfaces/json.interface'

@Component({
	selector: 'app-formatter',
	templateUrl: './formatter.component.html',
	imports: [OutputToolbarComponent, InputToolbarComponent, FormsModule],
	host: {
		class: 'formatter-layout',
		role: 'application',
	},
})
export class FormatterComponent {
	private readonly domParser = new DOMParser()
	readonly indentType = signal<IndentType>('Spaces', { equal: isEqual })
	readonly indentSize = signal<IndentSize>(2, { equal: isEqual })
	protected readonly input = signal<string>(sessionStorage.getItem('cached_input') ?? '')
	protected readonly decodeBase64 = signal(false)
	protected readonly encodeBase64 = signal(false)
	protected readonly format = signal<Format>('json')

	protected readonly decodedValue = computed(() => {
		if (this.decodeBase64()) {
			return atob(this.input())
		}
		return this.input().trim()
	})

	readonly output = computed(() => {
		try {
			switch (this.format()) {
				case 'json': {
					// TODO: Fix the select component so it returns a number when it's passed a list of numbers
					const size = Number(this.indentSize()) as IndentSize
					return formatJson(this.decodedValue(), this.indentType(), size)
				}
				case 'xml': {
					return {
						data: this.decodedValue().trim() ? this.getFormattedXML() : '',
					}
				}
				default: {
					return {
						data: this.decodedValue().trim(),
					}
				}
			}
		} catch (e) {
			return {
				data: this.input().trim(),
				error: (e as Error).message,
			}
		}
	})

	constructor() {
		effect(() => {
			sessionStorage.setItem('cached_input', this.input())
		})
	}

	private getFormattedXML(): string {
		const sourceDoc = this.domParser.parseFromString(this.decodedValue(), 'application/xhtml+xml')
		if (sourceDoc.documentElement.localName === 'parsererror') {
			throw new Error(sourceDoc.documentElement.textContent || '')
		}
		// FIXME: Put indents in Firefox
		// FIXME: Remove the header in Firefox
		// TODO: Choose between spaces and tabs for indentation
		const xsltDoc = this.domParser.parseFromString(
			`<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
	<xsl:strip-space elements="*"/>
	<xsl:template match="para[content-style][not(text())]">
		<xsl:value-of select="normalize-space(.)"/>
	</xsl:template>
	<xsl:template match="node()|@*">
		<xsl:copy><xsl:apply-templates select="node()|@*"/></xsl:copy>
	</xsl:template>
	<xsl:output indent="yes"/>
</xsl:stylesheet>`,
			'application/xml',
		)
		const xsltProcessor = new XSLTProcessor()
		xsltProcessor.importStylesheet(xsltDoc)
		const resultDoc = xsltProcessor.transformToDocument(sourceDoc)
		console.log(resultDoc)
		const resultXml = new XMLSerializer().serializeToString(resultDoc)
		return resultXml
	}

	protected readonly encodedValue = computed(() => {
		if (this.encodeBase64() && !this.output().error) {
			return btoa(this.output().data)
		}
		return this.output().data
	})

	protected copy(): void {
		copy(this.output().data)
	}

	protected download(): void {
		download(this.output().data)
	}

	protected reset(): void {
		this.input.set('')
	}
}
