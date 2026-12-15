<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const route = useRoute()
const menuOpen = ref(false)
const ready = ref(false)
const scrolled = ref(false)
const progress = ref(0)
const toggle = ref<HTMLButtonElement | null>(null)
let frame = 0
let resize: ResizeObserver | undefined
const links = [
	{ to: '/projetos', label: 'Projetos' },
	{ to: '/certificados', label: 'Certificados' },
	{ to: '/sobre', label: 'Sobre' },
	{ to: '/#criativo', label: 'O Imagineiro' },
]

function measure() {
	frame = 0
	scrolled.value = window.scrollY > 45
	progress.value = Math.min(1, Math.max(0, window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)))
}
function queue() {
	if (!frame)
		frame = requestAnimationFrame(measure)
}
function dismiss(restore = false) {
	const wasOpen = menuOpen.value
	menuOpen.value = false
	if (restore && wasOpen)
		toggle.value?.focus()
}

watch(() => route.fullPath, () => dismiss())
onMounted(() => {
	ready.value = true
	measure()
	window.addEventListener('scroll', queue, { passive: true })
	window.addEventListener('resize', queue, { passive: true })
	if ('ResizeObserver' in window) {
		resize = new ResizeObserver(queue)
		resize.observe(document.body)
	}
})
onUnmounted(() => {
	window.removeEventListener('scroll', queue)
	window.removeEventListener('resize', queue)
	resize?.disconnect()
	cancelAnimationFrame(frame)
})
</script>

<template>
	<div class="reading-progress" aria-hidden="true">
		<span :style="{ transform: `scaleX(${progress})` }" />
	</div>
	<header id="nav" class="nav" :class="{ 'scrolled': scrolled || route.path !== '/', 'nav-ready': ready }" @keydown.esc="dismiss(true)">
		<NuxtLink to="/" class="brand" aria-label="Tiago Martins, início" :aria-current="route.path === '/' ? 'page' : undefined" @click="dismiss()">
			<span class="mark" aria-hidden="true"><svg viewBox="0 0 36 36"><path d="M2 6h22v4h-9v20h-4V10H2zm17 7h4l5 8 5-8h4v17h-4V19l-5 8-5-8v11h-4z" fill="currentColor" /></svg></span><span>TIAGO<br>MARTINS</span>
		</NuxtLink>
		<nav id="nav-links" :class="{ open: menuOpen }" aria-label="Navegação principal">
			<NuxtLink v-for="link in links" :key="link.to" :to="link.to" :class="{ active: route.path === link.to }" :aria-current="route.path === link.to ? 'page' : undefined" @click="dismiss()">
				{{ link.label }}
			</NuxtLink>
			<a class="nav-contact" href="#contato" @click="dismiss()">Contato</a>
		</nav>
		<button ref="toggle" class="menu-toggle" type="button" aria-controls="nav-links" :aria-expanded="menuOpen" :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'" @click="menuOpen = !menuOpen">
			<span /><span />
		</button>
	</header>
</template>
