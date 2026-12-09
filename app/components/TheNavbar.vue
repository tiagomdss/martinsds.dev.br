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

function onToggleTheme() {
	const current = colorMode.preference
	if (current === 'system')
		colorMode.preference = 'light'
	else if (current === 'light')
		colorMode.preference = 'dark'
	else colorMode.preference = 'system'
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
		window.scrollTo({ top: 0, behavior: 'smooth' })
		openMobile.value = false
		return
	}
	await router.push({ path: '/' })
	openMobile.value = false
}
</script>

<template>
	<header class="fixed top-0 inset-x-0 z-50 border-b border-line bg-surface/80 backdrop-blur-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-[0_1px_0_rgba(255,255,255,0.04)]">
		<nav aria-label="Navegação principal" class="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
			<NuxtLink
				to="/"
				class="flex items-center gap-3 group shrink-0"
				@click.prevent="goHome"
			>
				<img
					src="/logo-black.png"
					alt="Tiago Martins"
					class="h-8 w-auto dark:hidden transition-opacity duration-150 group-hover:opacity-80"
					width="32"
					height="32"
				>
				<img
					src="/logo-white.png"
					alt="Tiago Martins"
					class="h-8 w-auto hidden dark:block transition-opacity duration-150 group-hover:opacity-80"
					width="32"
					height="32"
				>
				<span class="font-display text-base font-bold tracking-tight text-ink">
					Tiago Martins
				</span>
			</NuxtLink>

			<div class="hidden md:flex items-center gap-1">
				<NuxtLink
					v-for="link in navLinks"
					:key="link.to"
					:to="link.to"
					class="relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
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
					class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-ink text-canvas hover:opacity-90 btn-press"
				>
					Contato
				</a>

				<button
					type="button"
					class="w-9 h-9 rounded-lg border border-line bg-surface hover:border-line-strong text-ink-secondary hover:text-ink flex items-center justify-center btn-press"
					:aria-label="`Alternar tema (atual: ${themeLabel})`"
					:title="`Tema: ${themeLabel}`"
					@click="onToggleTheme"
				>
					<Icon v-if="colorMode.preference === 'light'" name="heroicons:sun-20-solid" class="w-4 h-4" />
					<Icon v-else-if="colorMode.preference === 'dark'" name="heroicons:moon-20-solid" class="w-4 h-4" />
					<Icon v-else name="heroicons:computer-desktop-20-solid" class="w-4 h-4" />
				</button>

				<button
					type="button"
					class="md:hidden w-9 h-9 rounded-lg border border-line bg-surface hover:border-line-strong text-ink flex items-center justify-center btn-press"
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
						class="w-9 h-9 rounded-lg flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-surface-subtle transition-colors duration-150"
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
						class="px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150"
						:class="isActive(link.to)
							? 'bg-surface-subtle text-ink font-semibold'
							: 'text-ink-secondary hover:text-ink hover:bg-surface-subtle/60'"
						@click="openMobile = false"
					>
						{{ link.label }}
					</NuxtLink>

					<a
						href="#contato"
						class="mt-2 px-4 py-3 rounded-lg text-sm font-medium bg-ink text-canvas text-center btn-press"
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
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg border text-xs font-medium btn-press"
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
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg border text-xs font-medium btn-press"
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
								class="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg border text-xs font-medium btn-press"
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
