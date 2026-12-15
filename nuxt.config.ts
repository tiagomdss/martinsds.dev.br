import process from 'node:process'

const socialCard = 'https://martinsds.dev.br/portfolio/cinema/social-card-v2.jpg'
const socialAlt = 'Retrato de Tiago Martins, liderança técnica e engenharia frontend no Rio de Janeiro.'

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
				{ name: 'theme-color', content: '#121514' },
				{ property: 'og:locale', content: 'pt_BR' },
				{ property: 'og:image', content: socialCard },
				{ property: 'og:image:type', content: 'image/jpeg' },
				{ property: 'og:image:width', content: '1200' },
				{ property: 'og:image:height', content: '630' },
				{ property: 'og:image:alt', content: socialAlt },
				{ name: 'twitter:card', content: 'summary_large_image' },
				{ name: 'twitter:image', content: socialCard },
				{ name: 'twitter:image:alt', content: socialAlt },
			],
			link: [
				{ rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-latin.woff2', crossorigin: 'anonymous' },
				{ rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico?v=2' },
				{ rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon-tm.svg?v=2' },
				{ rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=2' },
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
	site: {
		url: 'https://martinsds.dev.br/',
		name: 'Tiago Martins',
		description: 'Gerente de Operação da Tecnologia da Informação',
		defaultLocale: 'pt-BR',
		identity: {
			type: 'Person',
		},
	},
	ogImage: {
		enabled: false,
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
