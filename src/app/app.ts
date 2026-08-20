import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Footer } from '@components/footer'
import { Header } from '@components/header'

@Component({
	selector: 'app-root',
	templateUrl: './app.html',
	imports: [Header, Footer, RouterOutlet],
	host: {
		class: 'flex flex-col h-screen',
	},
})
export class App {}
