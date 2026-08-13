import { Component, forwardRef, input, model } from '@angular/core'
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms'
import { IconName, NgxBootstrapIconsModule } from 'ngx-bootstrap-icons'

type ValueCallback<T> = (value: T) => void

@Component({
	selector: 'app-select',
	templateUrl: './select.component.html',
	imports: [NgxBootstrapIconsModule],
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => SelectComponent),
			multi: true,
		},
	],
	host: {
		class: 'text-black dark:text-white rounded-sm bg-transparent inline-flex gap-1 items-center',
		role: 'presentation',
	},
})
export class SelectComponent<T> implements ControlValueAccessor {
	readonly icon = input<IconName>()
	readonly label = input<string>()
	readonly srOnlyLabel = input<string>()
	readonly id = input<string>()
	readonly value = model<T>()
	readonly list = input<T[]>([])

	public disabled = false

	public onChange?: ValueCallback<T>
	public onTouched?: ValueCallback<T>

	write(event: Event): void {
		const target = event.target as HTMLSelectElement
		this.onChange?.(target.value as T)
	}

	writeValue(value: T): void {
		this.value.set(value)
	}

	registerOnChange(fn: ValueCallback<T>): void {
		this.onChange = fn
	}

	registerOnTouched(fn: ValueCallback<T>): void {
		this.onTouched = fn
	}

	setDisabledState(isDisabled: boolean): void {
		this.disabled = isDisabled
	}
}
