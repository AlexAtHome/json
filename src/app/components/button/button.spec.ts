import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Button } from './button'
import { beforeEach, describe, expect, it } from 'vitest'

describe('ButtonComponent', () => {
	let component: Button
	let fixture: ComponentFixture<Button>

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [Button],
		}).compileComponents()

		fixture = TestBed.createComponent(Button)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})
})
