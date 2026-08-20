import { ComponentFixture, TestBed } from '@angular/core/testing'

import { Header } from './header'
import { NgxBootstrapIconsModule, github } from 'ngx-bootstrap-icons'
import { RouterTestingModule } from '@angular/router/testing'

describe(Header.name, () => {
	let component: Header
	let fixture: ComponentFixture<Header>

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [RouterTestingModule, Header, NgxBootstrapIconsModule.pick({ github })],
			providers: [],
		}).compileComponents()

		fixture = TestBed.createComponent(Header)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})
})
