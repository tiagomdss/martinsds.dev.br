import process from 'node:process'

const cspDirectives = [
	'default-src \'self\'',
	'script-src \'self\' \'unsafe-inline\' https://va.vercel-scripts.com',
	'style-src \'self\' \'unsafe-inline\' https://fonts.googleapis.com',
	'font-src \'self\' https://fonts.gstatic.com data:',
	'img-src \'self\' data: https://s0.wp.com',
	'connect-src \'self\' https://api.iconify.design https://api.unisvg.com https://api.simplesvg.com https://vitals.vercel-insights.com https://va.vercel-scripts.com',
	'frame-ancestors \'none\'',
	'base-uri \'self\'',
	'form-action \'self\'',
	'upgrade-insecure-requests',
].join('; ')

export default defineNuxtConfig({
	compatibilityDate: '2025-07-01',
	runtimeConfig: {
		resendApiKey: process.env.RESEND_API_KEY || '',
		contactEmail: process.env.CONTACT_EMAIL || '',
	},
	nitro: {
		experimental: {
			wasm: true,
		},
		rollupConfig: {
			external: ['@react-email/render', /@resvg\/resvg-js/],
		},
	},
	css: ['~/assets/global.css'],
	srcDir: 'app',
	modules: [
		'@nuxt/ui',
		'@nuxtjs/google-fonts',
		'@vueuse/nuxt',
		'@nuxt/icon',
		'@nuxtjs/seo',
		'@nuxt/image',
		'@nuxtjs/color-mode',
		'@nuxtjs/tailwindcss',
	],
	app: {
		head: {
			templateParams: {
				separator: '•',
			},
			meta: [
				{ name: 'theme-color', content: '#F6F7F6', media: '(prefers-color-scheme: light)' },
				{ name: 'theme-color', content: '#0B0D0E', media: '(prefers-color-scheme: dark)' },
			],
			link: [
				{ rel: 'icon', type: 'image/png', href: '/logo-icon.png' },
				{ rel: 'shortcut icon', type: 'image/png', href: '/logo-icon.png' },
				{ rel: 'apple-touch-icon', href: '/logo-icon.png' },
			],
		},
		pageTransition: { name: 'page', mode: 'out-in' },
	},
	routeRules: {
		'/**': {
			headers: {
				'Content-Security-Policy': cspDirectives,
				'X-Content-Type-Options': 'nosniff',
				'X-Frame-Options': 'DENY',
				'Referrer-Policy': 'strict-origin-when-cross-origin',
				'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
				'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
				'Cross-Origin-Opener-Policy': 'same-origin',
				'X-XSS-Protection': '0',
			},
		},
	},
	colorMode: {
		preference: 'system',
		fallback: 'dark',
		classSuffix: '',
		storageKey: 'theme',
		storage: 'cookie',
	},
	googleFonts: {
		display: 'swap',
		families: {
			'Plus Jakarta Sans': [500, 600, 700, 800],
			'Inter': [400, 500, 600],
			'JetBrains Mono': [400, 500],
		},
	},
	site: {
		url: 'https://martinsds.dev.br/',
		name: 'Tiago Martins',
		description: 'Gerente de Operação da Tecnologia da Informação',
		defaultLocale: 'pt-BR',
		identity: {
			type: 'Person',
		},
	},
	linkChecker: {
		enabled: false,
	},
	sitemap: {
		zeroRuntime: true,
	},
	image: {
		provider: 'none',
	},
	devtools: {
		enabled: process.env.NODE_ENV === 'development',
	},
})
