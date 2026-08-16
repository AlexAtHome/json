import { ComponentFixture, TestBed } from '@angular/core/testing'

import { FormatterComponent } from './formatter.component'
import {
	NgxBootstrapIconsModule,
	clipboard,
	codeSlash,
	download,
	indent,
	textIndentLeft,
	trash,
} from 'ngx-bootstrap-icons'
import { describe, beforeEach, it, expect, vi } from 'vitest'
import { FormatStorage } from '@func/storage'

describe(FormatterComponent.name, () => {
	let component: FormatterComponent
	let fixture: ComponentFixture<FormatterComponent>

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [NgxBootstrapIconsModule.pick({ clipboard, indent, textIndentLeft, download, trash, codeSlash })],
			providers: [
				{
					provide: FormatStorage,
					useValue: {
						restoreFormat: vi.fn(),
						saveFormat: vi.fn(),
					},
				},
			],
		}).compileComponents()

		fixture = TestBed.createComponent(FormatterComponent)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should decode a string before converting to json', () => {
		component.decodeBase64.set(true)
		component.indentType.set('Tabs')
		const foo = { foo: 'bar' }
		const expected = JSON.stringify(foo, null, '\t')
		component.input.set('eyJmb28iOiJiYXIifQ==')
		expect(component.output().data).toBe(expected)
	})

	describe('when the json is invalid', () => {
		it('contains the error text', () => {
			component.input.set('{invalidjsonhere')
			expect(component.output().error).toBeTruthy()
		})

		it('does not prettify the output', () => {
			const input = '{foo:bar'
			component.input.set(input)
			expect(component.output().data).toBe(input)
		})
	})

	it('should trim a plain text', () => {
		component.format.set('plain')
		component.input.set('   untrimmed     text    ')
		expect(component.output().data).toBe('untrimmed     text')
	})
})
