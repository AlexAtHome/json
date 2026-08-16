import { ComponentFixture, TestBed } from '@angular/core/testing'
import { OutputToolbarComponent } from './output-toolbar.component'
import {
	NgxBootstrapIconsModule,
	clipboard,
	codeSlash,
	download,
	indent,
	textIndentLeft,
	trash,
} from 'ngx-bootstrap-icons'
import { FormatStorage } from '@func/storage'
import { beforeEach, describe, expect, it, vi } from 'vitest'

describe(OutputToolbarComponent.name, () => {
	let component: OutputToolbarComponent
	let fixture: ComponentFixture<OutputToolbarComponent>

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [NgxBootstrapIconsModule.pick({ clipboard, indent, textIndentLeft, download, trash, codeSlash })],
			providers: [
				{
					provide: FormatStorage,
					useValue: {
						restoreIndent: vi.fn(),
						saveIndent: vi.fn(),
					},
				},
			],
		}).compileComponents()

		fixture = TestBed.createComponent(OutputToolbarComponent)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should restore indent settings', () => {
		const store = TestBed.inject(FormatStorage)
		store.saveIndent({
			size: 4,
			type: 'Tabs',
		})
		fixture.destroy()
		fixture = TestBed.createComponent(OutputToolbarComponent)
		component = fixture.componentInstance
		fixture.detectChanges()

		expect(component.indentSize()).toEqual(4)
		expect(component.indentType()).toEqual('Tabs')
	})

	it('should send the copy signal', () => {
		vi.spyOn(component.copyClick, 'emit')
		component.copyOutput()
		expect(component.copyClick.emit).toHaveBeenCalled()
	})

	it('should send the download signal', () => {
		vi.spyOn(component.downloadClick, 'emit')
		component.downloadOutput()
		expect(component.downloadClick.emit).toHaveBeenCalled()
	})
})
