import {
	afterRenderEffect,
	booleanAttribute,
	Component,
	ElementRef,
	input,
	model,
	output,
	signal,
	viewChild,
} from '@angular/core'
import { FormCheckboxControl } from '@angular/forms/signals'

@Component({
	selector: 'app-toggle',
	styleUrl: './toggle.css',
	templateUrl: './toggle.html',
	host: {
		role: 'checkbox',
		tabindex: '0',
		'[class.checked]': 'checked()',
		'(keydown.enter)': 'inputRef().nativeElement.click()',
		'(keydown.space)': 'inputRef().nativeElement.click()',
		'[attr.aria-label]': 'label()',
	},
})
export class Toggle implements FormCheckboxControl {
	readonly checked = model(false)
	readonly disabled = model(false)
	readonly readonly = input(false, { transform: booleanAttribute })
	readonly invalid = input(false, { transform: booleanAttribute })
	readonly touched = input(false)
	readonly required = input(false, { transform: booleanAttribute })
	readonly touch = output()

	protected readonly label = signal<string>('')

	protected inputRef = viewChild.required<ElementRef<HTMLInputElement>>('input')

	constructor() {
		afterRenderEffect(() => {
			const input = this.inputRef().nativeElement
			const label = input.closest('label')
			if (label) {
				this.label.set(label.innerText)
			}
		})
	}

	protected toggle(): void {
		this.checked.update((v) => !v)
	}
}
