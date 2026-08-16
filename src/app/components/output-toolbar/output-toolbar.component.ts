import { Component, inject, model, OnInit, output } from '@angular/core'
import { Button } from '@components/button'
import { FormsModule } from '@angular/forms'
import { NgxBootstrapIconsModule } from 'ngx-bootstrap-icons'
import { IndentSize, IndentType, indentSizes, indentTypes } from '@interfaces/json.interface'
import { SelectComponent } from '@components/select'
import { Toggle } from '@components/toggle/toggle'
import { FormatStorage } from '@func/storage'

@Component({
	selector: 'app-output-toolbar',
	imports: [NgxBootstrapIconsModule, Button, FormsModule, SelectComponent, Toggle],
	templateUrl: './output-toolbar.component.html',
	host: {
		class: 'flex flex-row items-center flex-wrap gap-4',
	},
})
export class OutputToolbarComponent implements OnInit {
	readonly indentSizes = indentSizes
	readonly indentTypes = indentTypes
	readonly indentSize = model<IndentSize>(4)
	readonly indentType = model<IndentType>('Tabs')
	readonly encodeBase64 = model(false)

	readonly downloadClick = output<void>()
	readonly copyClick = output<void>()

	private readonly store = inject(FormatStorage)

	ngOnInit(): void {
		const storedSettings = this.store.restoreIndent()
		if (storedSettings) {
			this.indentSize.set(+storedSettings.size as IndentSize)
			this.indentType.set(storedSettings.type)
		}
	}

	public saveIndent(): void {
		const indent = { size: this.indentSize(), type: this.indentType() }
		this.store.saveIndent(indent)
	}

	public copyOutput(): void {
		this.copyClick.emit()
	}

	public downloadOutput(): void {
		this.downloadClick.emit()
	}
}
