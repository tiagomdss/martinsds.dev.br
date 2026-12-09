<script setup lang="ts">
import { computed, ref, useHead } from '#imports'
import { type ProjectCategory, useProjects } from '~/composables/useProjects'

useHead({ title: 'Projetos' })

const { projects } = useProjects()

const activeCategory = ref<'Todos' | ProjectCategory>('Todos')

const categories: Array<'Todos' | ProjectCategory> = [
	'Todos',
	'Institucional',
	'Sistemas',
	'Produto & Web',
]

const filteredProjects = computed(() => {
	if (activeCategory.value === 'Todos')
		return projects
	return projects.filter(p => p.category === activeCategory.value)
})

function countByCategory(category: 'Todos' | ProjectCategory) {
	if (category === 'Todos')
		return projects.length
	return projects.filter(p => p.category === category).length
}
</script>

<template>
	<div class="relative py-16 lg:py-24">
		<div class="max-w-6xl mx-auto px-6 lg:px-8">
			<div class="max-w-2xl mb-10 space-y-4">
				<h1 class="hero-enter font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-ink">
					Projetos
				</h1>
				<p class="hero-enter-delay-1 text-base sm:text-lg text-ink-secondary leading-relaxed">
					Seleção completa de sistemas, portais institucionais e aplicações web desenvolvidas em produção.
				</p>
			</div>

			<!-- Category filter -->
			<div
				role="tablist"
				aria-label="Filtrar projetos por categoria"
				class="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-line glass-surface mb-10"
			>
				<button
					v-for="category in categories"
					:key="category"
					type="button"
					role="tab"
					:aria-selected="activeCategory === category"
					class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 btn-press"
					:class="activeCategory === category
						? 'bg-ink text-canvas'
						: 'text-ink-secondary hover:text-ink hover:bg-surface-subtle/60'"
					@click="activeCategory = category"
				>
					<span>{{ category }}</span>
					<span
						class="font-mono text-xs tabular-nums"
						:class="activeCategory === category ? 'opacity-80' : 'text-ink-muted'"
					>
						{{ countByCategory(category) }}
					</span>
				</button>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				<ProjectCard v-for="project in filteredProjects" :key="project.href" :project="project" />
			</div>
		</div>
	</div>
</template>
