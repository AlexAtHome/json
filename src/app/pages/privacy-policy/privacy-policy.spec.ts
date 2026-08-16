import { ComponentFixture, TestBed } from '@angular/core/testing'

import PrivacyPolicyPage from './privacy-policy'
import { describe, beforeEach, it, expect } from 'vitest'

describe(PrivacyPolicyPage.name, () => {
	let component: PrivacyPolicyPage
	let fixture: ComponentFixture<PrivacyPolicyPage>

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [PrivacyPolicyPage],
		})
		fixture = TestBed.createComponent(PrivacyPolicyPage)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})
})
