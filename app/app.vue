<script setup lang="ts">
import { useHead } from '#imports'

useHead({
	htmlAttrs: { lang: 'pt-BR' },
	bodyAttrs: { class: 'bg-canvas text-ink' },
})
</script>

<template>
	<div class="min-h-dvh bg-canvas text-ink font-sans antialiased selection:bg-accent-soft selection:text-ink">
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>
