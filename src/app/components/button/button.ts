import { Component, input } from '@angular/core'

@Component({
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'button[appButton]',
	template: `<ng-content />`,
	styleUrl: './button.css',
	host: {
		'[class]': '`color-${color()}`',
	},
})
export class Button {
	readonly color = input<'green' | 'blue' | 'red'>('blue')
}
