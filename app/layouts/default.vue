<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { mountInnerMotion } from '~/utils/mountInnerMotion.js'

const root = ref<HTMLElement | null>(null)
let dispose: (() => void) | undefined
onMounted(() => {
	if (root.value)
		dispose = mountInnerMotion(root.value)
})
onUnmounted(() => dispose?.())
</script>

<template>
	<div id="inicio" ref="root" class="cinema-home cinema-inner">
		<a class="skip" href="#conteudo-principal">Pular para o conteúdo principal</a>
		<CinemaNavigation />
		<main id="conteudo-principal" class="inner-main">
			<slot />
		</main>
		<CinemaFooter />
	</div>
</template>

<style src="~/assets/css/cinema.css"></style>

<style src="~/assets/css/cinema-inner.css"></style>
