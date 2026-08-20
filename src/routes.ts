import type { Routes } from '@angular/router'
import { FormatterPage } from '@pages/formatter'

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: FormatterPage,
	},
	{
		path: 'privacy-policy',
		loadComponent: () => import('./app/pages/privacy-policy/privacy-policy'),
	},
]
