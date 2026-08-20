import { ComponentFixture, TestBed } from '@angular/core/testing'

import { Footer } from './footer'
import { RouterTestingModule } from '@angular/router/testing'
import { provideServiceWorker } from '@angular/service-worker'

describe(Footer.name, () => {
	let component: Footer
	let fixture: ComponentFixture<Footer>

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [RouterTestingModule, Footer],
			providers: [
				provideServiceWorker('sw-test.js', {
					enabled: false,
				}),
			],
		})
		fixture = TestBed.createComponent(Footer)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})
})
