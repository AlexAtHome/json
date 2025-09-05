import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { ChildrenOutletContexts, RouterOutlet } from '@angular/router'
import { routeAnimations } from '@animations/route'
import { FooterComponent } from '@components/footer'
import { HeaderComponent } from '@components/header'

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	imports: [HeaderComponent, FooterComponent, RouterOutlet],
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [routeAnimations],
	host: {
		class: 'flex flex-col h-screen',
	},
})
export class AppComponent {
	private readonly contexts = inject(ChildrenOutletContexts)

	getRouteAnimation(): string {
		let state = this.contexts.getContext('primary')?.route?.snapshot?.data?.['animation'] ?? 'none'
		if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
			state += 'Fade'
		}
		return state
	}
}
