<script setup lang="ts">
import { useHead, useProjects } from '#imports'

useHead({
	title: 'Gerente de Operação de TI',
})

const { projects, featuredProjects } = useProjects()

const pillars = [
	{
		title: 'Operações de TI',
		description: 'Gestão de infraestrutura, alta disponibilidade, performance e continuidade de serviços críticos.',
		icon: 'heroicons:server-stack-20-solid',
	},
	{
		title: 'Engenharia Frontend',
		description: 'Interfaces modernas em Nuxt, Vue, TypeScript e Tailwind com foco em acessibilidade e velocidade.',
		icon: 'heroicons:code-bracket-20-solid',
	},
	{
		title: 'Gestão Ágil & DevOps',
		description: 'Liderança técnica com Scrum, melhoria contínua de pipelines CI/CD, logging e monitoramento.',
		icon: 'heroicons:squares-2x2-20-solid',
	},
]

const coreStack = [
	{ name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' },
	{ name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
	{ name: 'TypeScript', icon: 'simple-icons:typescript' },
	{ name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
	{ name: 'Node.js', icon: 'simple-icons:nodedotjs' },
	{ name: 'Java', icon: 'mdi:language-java' },
	{ name: 'PHP', icon: 'simple-icons:php' },
	{ name: 'MySQL', icon: 'simple-icons:mysql' },
	{ name: 'MongoDB', icon: 'simple-icons:mongodb' },
	{ name: 'Git', icon: 'simple-icons:git' },
]

const socialLinks = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/tiago-martins-041b48156/',
		icon: 'simple-icons:linkedin',
		external: true,
	},
	{
		label: 'GitHub',
		href: 'https://github.com/tiagomdss',
		icon: 'simple-icons:github',
		external: true,
	},
	{
		label: 'Instagram',
		href: 'https://www.instagram.com/eusoutinhoo',
		icon: 'simple-icons:instagram',
		external: true,
	},
	{
		label: 'E-mail',
		href: 'mailto:tiago.mds@live.com',
		icon: 'heroicons:envelope-20-solid',
		external: false,
	},
]
</script>

<template>
	<div class="relative">
		<!-- Hero -->
		<section class="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
				<div class="lg:col-span-7 space-y-7">
					<h1 class="hero-enter font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-ink">
						Gerente de Operação da Tecnologia da Informação
					</h1>

					<p class="hero-enter-delay-1 text-base sm:text-lg text-ink-secondary max-w-[58ch] leading-relaxed">
						Sou <strong class="font-semibold text-ink">Tiago Martins</strong>. Uno liderança operacional de TI com engenharia frontend para entregar produtos digitais rápidos, acessíveis e confiáveis.
					</p>

					<div class="hero-enter-delay-2 flex flex-wrap items-center gap-3 pt-1">
						<a
							href="#contato"
							class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-canvas text-sm font-medium hover:opacity-90 btn-press"
						>
							<span>Iniciar conversa</span>
							<Icon name="heroicons:arrow-right-20-solid" class="w-4 h-4" />
						</a>

						<NuxtLink
							to="/projetos"
							class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-line glass-surface text-sm font-medium text-ink hover:border-line-strong btn-press"
						>
							<span>Explorar projetos</span>
						</NuxtLink>
					</div>

					<div class="hero-enter-delay-3 pt-4 border-t border-line flex flex-wrap items-center gap-2">
						<a
							v-for="social in socialLinks"
							:key="social.label"
							:href="social.href"
							:target="social.external ? '_blank' : undefined"
							:rel="social.external ? 'noopener noreferrer' : undefined"
							class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-subtle transition-colors duration-150"
						>
							<Icon :name="social.icon" class="w-4 h-4" />
							<span>{{ social.label }}</span>
						</a>
					</div>
				</div>

				<div class="lg:col-span-5 hero-enter-delay-2">
					<div class="relative max-w-md mx-auto lg:ml-auto rounded-3xl overflow-hidden border border-line glass-surface p-2">
						<div class="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-surface-subtle">
							<img
								src="/tiago.jpg"
								alt="Retrato de Tiago Martins"
								width="480"
								height="600"
								fetchpriority="high"
								class="w-full h-full object-cover object-top"
							>
							<div class="absolute inset-x-3 bottom-3 rounded-xl border border-white/25 dark:border-white/10 bg-white/80 dark:bg-[#101315]/80 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
								<div>
									<p class="font-display text-sm font-bold text-ink leading-tight">
										Tiago Martins
									</p>
									<p class="text-xs text-ink-secondary">
										Rio de Janeiro, Brasil
									</p>
								</div>
								<span class="font-mono text-xs font-medium text-accent bg-accent-soft px-2.5 py-1 rounded-md tabular-nums shrink-0">
									8+ anos
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Pillars -->
		<section class="max-w-6xl mx-auto px-6 lg:px-8 pb-20 lg:pb-24">
			<div class="rounded-2xl border border-line glass-surface grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line overflow-hidden">
				<div v-for="pillar in pillars" :key="pillar.title" class="p-7 lg:p-8">
					<div class="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center mb-5">
						<Icon :name="pillar.icon" class="w-5 h-5" />
					</div>
					<h2 class="font-display text-lg font-bold tracking-tight text-ink mb-2">
						{{ pillar.title }}
					</h2>
					<p class="text-sm text-ink-secondary leading-relaxed">
						{{ pillar.description }}
					</p>
				</div>
			</div>
		</section>

		<!-- Featured Projects -->
		<section id="projects" class="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 border-t border-line">
			<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
				<div class="max-w-xl">
					<h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
						Projetos selecionados
					</h2>
					<p class="text-base text-ink-secondary leading-relaxed">
						Sistemas institucionais, dashboards de dados e aplicações web desenvolvidas com foco em clareza e desempenho.
					</p>
				</div>

				<NuxtLink
					to="/projetos"
					class="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-150 shrink-0"
				>
					<span>Ver todos ({{ projects.length }})</span>
					<Icon name="heroicons:arrow-right-20-solid" class="w-4 h-4" />
				</NuxtLink>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				<ProjectCard v-for="project in featuredProjects" :key="project.href" :project="project" />
			</div>
		</section>

		<!-- Stack -->
		<section class="max-w-6xl mx-auto px-6 lg:px-8 pb-24">
			<div class="rounded-2xl border border-line glass-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
				<div class="max-w-sm">
					<h2 class="font-display text-lg font-bold tracking-tight text-ink mb-1">
						Stack principal
					</h2>
					<p class="text-sm text-ink-secondary">
						Tecnologias usadas no dia a dia em produção.
					</p>
				</div>

				<div class="flex flex-wrap gap-2">
					<span
						v-for="item in coreStack"
						:key="item.name"
						class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-medium text-ink-secondary"
					>
						<Icon :name="item.icon" class="w-3.5 h-3.5 text-ink" />
						<span>{{ item.name }}</span>
					</span>
				</div>
			</div>
		</section>
	</div>
</template>
