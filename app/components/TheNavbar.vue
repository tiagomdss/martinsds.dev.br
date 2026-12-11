<script setup lang="ts">
import { computed, nextTick, ref, useColorMode, useRoute, useRouter } from '#imports'

const colorMode = useColorMode()
const route = useRoute()
const router = useRouter()
const openMobile = ref(false)

const navLinks = [
	{ to: '/', label: 'Início' },
	{ to: '/sobre', label: 'Sobre' },
	{ to: '/projetos', label: 'Projetos' },
	{ to: '/certificados', label: 'Certificados' },
]

const themeLabel = computed(() => {
	if (colorMode.preference === 'light')
		return 'Claro'
	if (colorMode.preference === 'dark')
		return 'Escuro'
	return 'Automático'
})

const themeIcon = ref<HTMLElement | null>(null)
let themeBusy = false

async function onToggleTheme(event: MouseEvent) {
	if (themeBusy)
		return

	const preference = colorMode.value === 'dark' ? 'light' : 'dark'
	const target = event.currentTarget
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	const apply = async () => {
		colorMode.preference = preference
		await nextTick()
	}

	if (reduceMotion || !(target instanceof HTMLElement) || !document.startViewTransition) {
		await apply()
		return
	}

	const root = document.documentElement
	const rect = target.getBoundingClientRect()
	const x = rect.left + rect.width / 2
	const y = rect.top + rect.height / 2
	const radius = Math.hypot(Math.max(x, root.clientWidth - x), Math.max(y, root.clientHeight - y)) + 2

	themeBusy = true
	root.style.setProperty('--wipe-x', `${x}px`)
	root.style.setProperty('--wipe-y', `${y}px`)
	root.style.setProperty('--wipe-radius', `${radius}px`)
	root.classList.add('theme-wipe')
	try {
		await document.startViewTransition(apply).finished
	}
	catch {
		if (colorMode.preference !== preference)
			await apply()
	}
	finally {
		root.classList.remove('theme-wipe')
		for (const property of ['--wipe-x', '--wipe-y', '--wipe-radius'])
			root.style.removeProperty(property)
		themeBusy = false
	}

	if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		themeIcon.value?.animate([
			{ transform: 'scale(.87) rotate(-12deg)', filter: 'blur(1.4px)', opacity: 0.65 },
			{ transform: 'none', filter: 'none', opacity: 1 },
		], { duration: 175, easing: 'cubic-bezier(.2,.7,.25,1)' })
	}
}

function isActive(path: string) {
	if (path === '/')
		return route.path === '/'
	return route.path.startsWith(path)
}

async function goHome(e?: Event) {
	if (route.path === '/') {
		e?.preventDefault()
		await nextTick()
		window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
		openMobile.value = false
		return
	}
	await router.push({ path: '/' })
	openMobile.value = false
}
</script>

<template>
	<header class="fixed top-0 inset-x-0 z-50 border-b border-line bg-surface/80 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-[0_1px_0_rgba(255,255,255,0.04)]">
		<nav aria-label="Navegação principal" class="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
			<NuxtLink
				to="/"
				class="flex items-center gap-3 group shrink-0"
				@click.prevent="goHome"
			>
				<TiagoMark />
				<span class="font-display text-base font-bold tracking-tight text-ink">
					Tiago Martins
				</span>
			</NuxtLink>

			<div class="hidden md:flex items-center gap-1">
				<NuxtLink
					v-for="link in navLinks"
					:key="link.to"
					:to="link.to"
					class="relative px-3.5 py-2 rounded text-sm font-medium transition-colors duration-150"
					:class="isActive(link.to)
						? 'text-ink bg-surface-subtle'
						: 'text-ink-secondary hover:text-ink hover:bg-surface-subtle/60'"
					:aria-current="isActive(link.to) ? 'page' : undefined"
				>
					{{ link.label }}
				</NuxtLink>
			</div>

			<div class="flex items-center gap-2">
				<a
					href="#contato"
					class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-sm font-medium bg-ink text-canvas hover:opacity-90 btn-press"
				>
					Contato
				</a>

				<button
					type="button"
					class="grid h-11 w-11 place-items-center rounded border border-line bg-surface text-ink hover:border-line-strong"
					aria-label="Tema escuro"
					:aria-pressed="colorMode.value === 'dark'"
					:title="colorMode.value === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'"
					@click="onToggleTheme"
				>
					<span ref="themeIcon" class="grid place-items-center">
						<Icon name="heroicons:sun" class="hidden w-5 h-5 dark:block" aria-hidden="true" />
						<Icon name="heroicons:moon" class="w-5 h-5 dark:hidden" aria-hidden="true" />
					</span>
				</button>

				<button
					:disabled="colorMode.preference === 'system'"
					type="button"
					class="hidden h-11 w-8 place-items-center text-ink-secondary hover:text-accent disabled:opacity-40 md:grid"
					aria-label="Seguir tema do sistema"
					:title="`Tema: ${themeLabel}. Seguir o sistema`"
					@click="colorMode.preference = 'system'"
				>
					<Icon name="heroicons:computer-desktop" class="w-4 h-4" aria-hidden="true" />
				</button>

				<button
					type="button"
					class="md:hidden w-9 h-9 rounded border border-line bg-surface hover:border-line-strong text-ink flex items-center justify-center btn-press"
					aria-label="Abrir menu de navegação"
					:aria-expanded="openMobile"
					@click="openMobile = true"
				>
					<Icon name="heroicons:bars-3-20-solid" class="w-5 h-5" />
				</button>
			</div>
		</nav>

		<USlideover
			v-model="openMobile"
			side="right"
			class="z-[60]"
			:ui="{
				width: 'w-72',
				overlay: { background: 'bg-black/50 backdrop-blur-xs' },
				base: 'bg-surface border-l border-line',
			}"
		>
			<div class="h-full flex flex-col bg-surface text-ink">
				<div class="px-6 h-16 flex items-center justify-between border-b border-line">
					<span class="font-display font-bold text-base tracking-tight">Menu</span>
					<button
						type="button"
						class="w-9 h-9 rounded flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-surface-subtle transition-colors duration-150"
						aria-label="Fechar menu"
						@click="openMobile = false"
					>
						<Icon name="heroicons:x-mark-20-solid" class="w-5 h-5" />
					</button>
				</div>

				<div class="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
					<NuxtLink
						v-for="link in navLinks"
						:key="link.to"
						:to="link.to"
						class="px-4 py-3 rounded text-sm font-medium transition-colors duration-150"
						:class="isActive(link.to)
							? 'bg-surface-subtle text-ink font-semibold'
							: 'text-ink-secondary hover:text-ink hover:bg-surface-subtle/60'"
						@click="openMobile = false"
					>
						{{ link.label }}
					</NuxtLink>

					<a
						href="#contato"
						class="mt-2 px-4 py-3 rounded text-sm font-medium bg-ink text-canvas text-center btn-press"
						@click="openMobile = false"
					>
						Entrar em contato
					</a>

					<div class="mt-6 pt-6 border-t border-line">
						<p class="px-2 text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
							Aparência
						</p>
						<div class="grid grid-cols-3 gap-2">
							<button
								type="button"
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded border text-xs font-medium btn-press"
								:class="colorMode.preference === 'light'
									? 'border-accent bg-accent-soft text-accent'
									: 'border-line text-ink-secondary hover:text-ink'"
								@click="colorMode.preference = 'light'"
							>
								<Icon name="heroicons:sun-20-solid" class="w-4 h-4" />
								Claro
							</button>
							<button
								type="button"
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded border text-xs font-medium btn-press"
								:class="colorMode.preference === 'dark'
									? 'border-accent bg-accent-soft text-accent'
									: 'border-line text-ink-secondary hover:text-ink'"
								@click="colorMode.preference = 'dark'"
							>
								<Icon name="heroicons:moon-20-solid" class="w-4 h-4" />
								Escuro
							</button>
							<button
								type="button"
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded border text-xs font-medium btn-press"
								:class="colorMode.preference === 'system'
									? 'border-accent bg-accent-soft text-accent'
									: 'border-line text-ink-secondary hover:text-ink'"
								@click="colorMode.preference = 'system'"
							>
								<Icon name="heroicons:computer-desktop-20-solid" class="w-4 h-4" />
								Auto
							</button>
						</div>
					</div>
				</div>
			</div>
		</USlideover>
	</header>
</template>
