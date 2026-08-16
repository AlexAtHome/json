import { Component, effect, inject, model, OnInit, output } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { SelectComponent } from '@components/select'
import { formats, type Format } from '@interfaces/json.interface'
import { Toggle } from '@components/toggle/toggle'
import { Button } from '@components/button'
import { NgxBootstrapIconsModule } from 'ngx-bootstrap-icons'
import { FormatStorage } from '@func/storage'

@Component({
	selector: 'app-input-toolbar',
	templateUrl: './input-toolbar.component.html',
	imports: [FormsModule, Button, SelectComponent, Toggle, NgxBootstrapIconsModule],
	host: {
		class: 'flex items-center gap-4',
	},
})
export class InputToolbarComponent implements OnInit {
	readonly decodeBase64 = model(false)
	readonly format = model<Format>('json')
	readonly resetClick = output<void>()
	protected readonly formats = formats

	private readonly store = inject(FormatStorage)

	constructor() {
		effect(() => {
			this.store.saveFormat(this.format())
		})
	}

	ngOnInit(): void {
		const storedFormat = this.store.restoreFormat()
		if (storedFormat) {
			this.format.set(storedFormat)
		}
	}

	reset(): void {
		this.resetClick.emit()
	}
}
