import { DatePipe } from '@angular/common'
import { Component } from '@angular/core'

@Component({
	selector: 'app-privacy-policy',
	imports: [DatePipe],
	templateUrl: './privacy-policy.html',
	host: {
		class: 'p-4 grow max-w-3xl gap-4 flex flex-col text-lg',
		role: 'article',
		'aria-labelledby': 'privacy-policy',
	},
})
export default class PrivacyPolicyPage {
	readonly lastUpdated = new Date('2026-08-16')
	readonly githubPrivacyPolicy = 'https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement'
}
