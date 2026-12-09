import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'
import colors from 'tailwindcss/colors'

export default <Partial<Config>>{
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
				sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
			},
			colors: {
				'primary': {
					...colors.teal,
					DEFAULT: colors.teal[600],
				},
				'canvas': 'rgb(var(--bg-rgb) / <alpha-value>)',
				'surface': 'rgb(var(--surface-rgb) / <alpha-value>)',
				'surface-subtle': 'rgb(var(--surface-subtle-rgb) / <alpha-value>)',
				'ink': 'rgb(var(--ink-rgb) / <alpha-value>)',
				'ink-secondary': 'var(--ink-secondary)',
				'ink-muted': 'var(--ink-muted)',
				'line': 'var(--border)',
				'line-strong': 'var(--border-strong)',
				'accent': {
					DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
					hover: 'var(--accent-hover)',
					soft: 'var(--accent-soft)',
				},
			},
			transitionTimingFunction: {
				'ease-out-expo': 'cubic-bezier(0.23, 1, 0.32, 1)',
				'ease-in-out-expo': 'cubic-bezier(0.77, 0, 0.175, 1)',
			},
			boxShadow: {
				'card': '0 1px 2px rgba(20, 20, 19, 0.04), 0 8px 24px -12px rgba(20, 20, 19, 0.08)',
				'card-hover': '0 2px 4px rgba(20, 20, 19, 0.05), 0 16px 32px -12px rgba(20, 20, 19, 0.14)',
				'card-dark': '0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 28px -12px rgba(0, 0, 0, 0.5)',
			},
		},
	},
	plugins: [
		typography,
	],
}
