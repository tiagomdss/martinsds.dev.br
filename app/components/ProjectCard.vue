<script setup lang="ts">
import type { Project } from '~/composables/useProjects'
import { computed, onMounted, ref } from '#imports'

const props = defineProps<{
	project: Project
}>()

const loading = ref(true)
const hasError = ref(false)
const imgRef = ref<HTMLImageElement | null>(null)

const imageSrc = computed(() => {
	if (props.project.img) {
		return `/portfolio/${props.project.img}`
	}
	return `https://s0.wp.com/mshots/v1/${encodeURIComponent(props.project.href)}?w=800&h=500`
})

const displayHost = computed(() => {
	try {
		return new URL(props.project.href).hostname.replace(/^www\./, '')
	}
	catch {
		return props.project.href
	}
})

function onLoad() {
	loading.value = false
}

function onError() {
	hasError.value = true
	loading.value = false
}

onMounted(() => {
	if (imgRef.value?.complete) {
		loading.value = false
	}
})
</script>

<template>
	<article
		class="group flex flex-col h-full rounded-2xl border border-line glass-surface overflow-hidden hover:border-line-strong hover:-translate-y-0.5 hover:shadow-card-hover transition-[transform,border-color,box-shadow] duration-200 ease-ease-out-expo"
	>
		<a
			:href="project.href"
			target="_blank"
			rel="noopener noreferrer"
			class="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle border-b border-line block"
			:aria-label="`Abrir projeto ${project.title} em nova aba`"
		>
			<div
				v-if="loading && !hasError"
				class="absolute inset-0 bg-surface-subtle animate-pulse"
				aria-hidden="true"
			/>

			<img
				v-if="!hasError"
				ref="imgRef"
				:src="imageSrc"
				:alt="`Pré-visualização do projeto ${project.title}`"
				loading="lazy"
				decoding="async"
				class="w-full h-full object-cover object-top transition-transform duration-500 ease-ease-out-expo group-hover:scale-[1.03]"
				@load="onLoad"
				@error="onError"
			>

			<div
				v-else
				class="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center bg-surface-subtle"
			>
				<Icon name="heroicons:globe-alt-20-solid" class="w-7 h-7 text-ink-muted" />
				<span class="font-mono text-xs text-ink-muted truncate max-w-full">{{ displayHost }}</span>
			</div>
		</a>

		<div class="p-6 flex flex-col flex-1">
			<div class="flex items-center justify-between gap-2 mb-2.5 text-xs font-mono text-ink-muted tabular-nums">
				<span>{{ project.category }}</span>
				<span>{{ project.year }}</span>
			</div>

			<h3 class="font-display text-lg font-bold tracking-tight text-ink mb-2 leading-snug">
				{{ project.title }}
			</h3>

			<p class="text-sm text-ink-secondary leading-relaxed mb-5 line-clamp-3 flex-1">
				{{ project.description }}
			</p>

			<div class="flex flex-wrap gap-1.5 mb-5">
				<span
					v-for="tag in project.tags.slice(0, 4)"
					:key="tag"
					class="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface-subtle text-ink-secondary border border-line"
				>
					{{ tag }}
				</span>
			</div>

			<a
				:href="project.href"
				target="_blank"
				rel="noopener noreferrer"
				class="mt-auto inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-line bg-canvas hover:border-accent hover:text-accent text-sm font-medium text-ink btn-press"
			>
				<span>Visitar projeto</span>
				<Icon
					name="heroicons:arrow-up-right-20-solid"
					class="w-4 h-4 text-ink-muted group-hover:text-accent transition-transform duration-200 ease-ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
				/>
			</a>
		</div>
	</article>
</template>
