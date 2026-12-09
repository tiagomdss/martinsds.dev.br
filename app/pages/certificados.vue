<script setup lang="ts">
import { computed, ref, useHead } from '#imports'

useHead({ title: 'Certificados' })

type Platform = 'Udemy' | 'Alura' | 'Origamid' | 'CertiProf'

interface Cert {
	nome: string
	plataforma: Platform
	icon: string
}

const tecnologias: Cert[] = [
	{ nome: 'Nuxt', plataforma: 'Udemy', icon: 'simple-icons:nuxtdotjs' },
	{ nome: 'TypeScript', plataforma: 'Udemy', icon: 'simple-icons:typescript' },
	{ nome: 'Node.js', plataforma: 'Udemy', icon: 'simple-icons:nodedotjs' },
	{ nome: 'Git', plataforma: 'Udemy', icon: 'simple-icons:git' },
	{ nome: 'Vite', plataforma: 'Udemy', icon: 'simple-icons:vite' },
	{ nome: 'MariaDB', plataforma: 'Udemy', icon: 'simple-icons:mariadb' },
	{ nome: 'Nextcloud', plataforma: 'Udemy', icon: 'simple-icons:nextcloud' },
	{ nome: 'MVVM', plataforma: 'Udemy', icon: 'heroicons:code-bracket-square-20-solid' },

	{ nome: 'Vue', plataforma: 'Alura', icon: 'simple-icons:vuedotjs' },
	{ nome: 'JavaScript', plataforma: 'Alura', icon: 'simple-icons:javascript' },
	{ nome: 'HTML5', plataforma: 'Alura', icon: 'simple-icons:html5' },
	{ nome: 'CSS3', plataforma: 'Alura', icon: 'simple-icons:css3' },
	{ nome: 'Java', plataforma: 'Alura', icon: 'mdi:language-java' },
	{ nome: 'WordPress', plataforma: 'Alura', icon: 'simple-icons:wordpress' },
	{ nome: 'MySQL / SQL', plataforma: 'Alura', icon: 'simple-icons:mysql' },
	{ nome: 'Jira', plataforma: 'Alura', icon: 'simple-icons:jira' },

	{ nome: 'Tailwind CSS', plataforma: 'Origamid', icon: 'simple-icons:tailwindcss' },
	{ nome: 'PHP', plataforma: 'Origamid', icon: 'simple-icons:php' },
	{ nome: 'Joomla', plataforma: 'Origamid', icon: 'simple-icons:joomla' },
	{ nome: 'MongoDB', plataforma: 'Origamid', icon: 'simple-icons:mongodb' },
	{ nome: 'GitHub', plataforma: 'Origamid', icon: 'simple-icons:github' },
	{ nome: 'GitLab', plataforma: 'Origamid', icon: 'simple-icons:gitlab' },
	{ nome: 'Realm', plataforma: 'Origamid', icon: 'simple-icons:realm' },
	{ nome: 'Scrum', plataforma: 'Origamid', icon: 'heroicons:users-20-solid' },

	{ nome: 'Scrum Master', plataforma: 'CertiProf', icon: 'heroicons:clipboard-document-check-20-solid' },
	{ nome: 'Agile Leader', plataforma: 'CertiProf', icon: 'heroicons:rocket-launch-20-solid' },
]

const platforms: Array<'Todas' | Platform> = ['Todas', 'Udemy', 'Alura', 'Origamid', 'CertiProf']
const activePlatform = ref<'Todas' | Platform>('Todas')

const filteredCerts = computed(() => {
	if (activePlatform.value === 'Todas')
		return tecnologias
	return tecnologias.filter(t => t.plataforma === activePlatform.value)
})

function countByPlatform(platform: 'Todas' | Platform) {
	if (platform === 'Todas')
		return tecnologias.length
	return tecnologias.filter(t => t.plataforma === platform).length
}
</script>

<template>
	<div class="relative py-16 lg:py-24">
		<div class="max-w-6xl mx-auto px-6 lg:px-8">
			<div class="max-w-2xl mb-10 space-y-4">
				<h1 class="hero-enter font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-ink">
					Certificados
				</h1>
				<p class="hero-enter-delay-1 text-base sm:text-lg text-ink-secondary leading-relaxed">
					Tecnologias, metodologias ágeis e ferramentas com formação certificada em plataformas reconhecidas.
				</p>
			</div>

			<!-- Platform Filter -->
			<div
				role="tablist"
				aria-label="Filtrar certificados por plataforma"
				class="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-line glass-surface mb-10"
			>
				<button
					v-for="platform in platforms"
					:key="platform"
					type="button"
					role="tab"
					:aria-selected="activePlatform === platform"
					class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 btn-press"
					:class="activePlatform === platform
						? 'bg-ink text-canvas'
						: 'text-ink-secondary hover:text-ink hover:bg-surface-subtle/60'"
					@click="activePlatform = platform"
				>
					<span>{{ platform }}</span>
					<span
						class="font-mono text-xs tabular-nums"
						:class="activePlatform === platform ? 'opacity-80' : 'text-ink-muted'"
					>
						{{ countByPlatform(platform) }}
					</span>
				</button>
			</div>

			<!-- Clean Glass Grid -->
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				<div
					v-for="cert in filteredCerts"
					:key="`${cert.plataforma}-${cert.nome}`"
					class="group rounded-xl border border-line glass-surface p-4 flex items-center justify-between gap-4 hover:border-line-strong hover:-translate-y-0.5 transition-[transform,border-color] duration-200 ease-ease-out-expo"
				>
					<div class="flex items-center gap-3.5 min-w-0">
						<div class="w-10 h-10 rounded-lg bg-surface border border-line flex items-center justify-center shrink-0 text-ink-secondary group-hover:text-accent transition-colors duration-150">
							<Icon :name="cert.icon" class="w-5 h-5" />
						</div>
						<span class="font-display text-sm font-semibold text-ink truncate">
							{{ cert.nome }}
						</span>
					</div>

					<span class="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md border border-line bg-surface text-ink-muted shrink-0">
						{{ cert.plataforma }}
					</span>
				</div>
			</div>
		</div>
	</div>
</template>
