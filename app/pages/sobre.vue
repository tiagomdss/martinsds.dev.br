<script setup lang="ts">
import { useHead } from '#imports'

useHead({ title: 'Sobre' })

const skills = [
	'Nuxt',
	'Vue.js',
	'TypeScript',
	'Tailwind CSS',
	'Node.js',
	'Java',
	'PHP',
	'JavaScript',
	'Scrum',
	'DevOps & CI/CD',
]

const highlights = [
	{
		title: 'Operações de TI',
		text: 'Gestão de infraestrutura, performance, disponibilidade e continuidade operacional.',
	},
	{
		title: 'Gestão Ágil',
		text: 'Facilitação de cerimônias Scrum, remoção de impedimentos e planejamento orientado a valor.',
	},
	{
		title: 'DevOps',
		text: 'Apoio em pipelines CI/CD, logging estruturado, monitoramento e boas práticas de entrega.',
	},
]

const education = [
	{
		title: 'MBA em Gestão de TI com ênfase em Gestão',
		institution: 'Universidade Veiga de Almeida (UVA)',
		period: '2026 – Presente',
		description:
      'Especialização focada em metodologias ágeis, liderança técnica e gestão de produtos digitais, voltada para liderar times de alta performance e otimizar fluxos de entrega de valor.',
		tags: ['Liderança', 'Scrum Master', 'PMBOK'],
		status: 'Em andamento',
	},
	{
		title: 'Gestão de Tecnologia da Informação',
		institution: 'Graduação concluída em 2020',
		period: '2018 – 2020',
		description:
      'Fundamentação sólida em algoritmos, estruturas de dados e engenharia de software. Trabalho de conclusão com ênfase em Otimização de Performance em Single Page Applications.',
		tags: ['Algoritmos', 'Sistemas Distribuídos', 'Performance Web'],
	},
]
</script>

<template>
	<div class="relative py-16 lg:py-24">
		<div class="max-w-6xl mx-auto px-6 lg:px-8 space-y-24">
			<!-- Intro -->
			<section class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
				<div class="lg:col-span-7 space-y-8">
					<div class="space-y-4">
						<h1 class="hero-enter font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-ink">
							Sobre
						</h1>
						<p class="hero-enter-delay-1 text-lg sm:text-xl font-medium text-accent">
							Gerente de Operação da Tecnologia da Informação
						</p>
					</div>

					<div class="hero-enter-delay-2 space-y-4 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[65ch]">
						<p>
							Olá! Sou <strong class="font-semibold text-ink">Tiago Martins</strong>. Atuo como Gerente de Operação da Tecnologia da Informação, com foco em excelência operacional, arquitetura web e liderança técnica.
						</p>
						<p>
							Construo experiências digitais modernas, acessíveis e performáticas utilizando <strong class="font-semibold text-ink">Nuxt, Vue e Tailwind CSS</strong>, unindo visão estratégica de operações, gestão ágil (Scrum) e práticas de DevOps.
						</p>
					</div>

					<!-- Atuação -->
					<div class="pt-4 space-y-4">
						<h2 class="font-display text-xl font-semibold tracking-tight text-ink">
							Frentes de atuação
						</h2>
						<div class="rounded-md border border-line glass-surface divide-y divide-line overflow-hidden">
							<div v-for="item in highlights" :key="item.title" class="p-5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6">
								<h3 class="font-display text-sm font-semibold text-ink sm:w-40 shrink-0">
									{{ item.title }}
								</h3>
								<p class="text-sm text-ink-secondary leading-relaxed">
									{{ item.text }}
								</p>
							</div>
						</div>
					</div>

					<!-- Habilidades -->
					<div class="pt-2 space-y-3">
						<h2 class="font-display text-sm font-semibold text-ink">
							Habilidades técnicas e gestão
						</h2>
						<div class="flex flex-wrap gap-2">
							<span
								v-for="skill in skills"
								:key="skill"
								class="px-3 py-1.5 rounded text-xs font-medium bg-surface border border-line text-ink-secondary"
							>
								{{ skill }}
							</span>
						</div>
					</div>
				</div>

				<div class="lg:col-span-5 space-y-5">
					<div class="rounded-3xl overflow-hidden border border-line glass-surface p-2">
						<div class="relative aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-surface-subtle">
							<img
								src="/portfolio/cinema/retrato.webp"
								alt="Tiago Martins"
								width="480"
								height="600"
								class="w-full h-full object-cover object-top"
							>
						</div>
					</div>

					<div class="grid grid-cols-2 gap-3">
						<a
							href="https://www.linkedin.com/in/tiago-martins-041b48156/"
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-line glass-surface text-sm font-medium text-ink hover:border-line-strong btn-press"
						>
							<Icon name="simple-icons:linkedin" class="w-4 h-4 text-accent" />
							<span>LinkedIn</span>
						</a>
						<a
							href="#contato"
							class="flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-ink text-canvas text-sm font-medium hover:opacity-90 btn-press"
						>
							<Icon name="heroicons:envelope-20-solid" class="w-4 h-4" />
							<span>Fale comigo</span>
						</a>
					</div>
				</div>
			</section>

			<!-- Educação -->
			<section class="pt-16 border-t border-line space-y-10">
				<div class="max-w-2xl">
					<h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-3">
						Educação e qualificações
					</h2>
					<p class="text-base text-ink-secondary">
						Trajetória acadêmica voltada à gestão de tecnologia e engenharia de software.
					</p>
				</div>

				<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<article
						v-for="item in education"
						:key="item.title"
						class="rounded-md border border-line glass-surface p-7 flex flex-col justify-between gap-6"
					>
						<div class="space-y-3">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<span class="font-mono text-xs text-ink-muted tabular-nums">
									{{ item.period }}
								</span>
								<span
									v-if="item.status"
									class="px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent-soft text-accent"
								>
									{{ item.status }}
								</span>
							</div>

							<div>
								<h3 class="font-display text-xl font-semibold tracking-tight text-ink leading-snug">
									{{ item.title }}
								</h3>
								<p class="text-sm font-medium text-accent mt-1">
									{{ item.institution }}
								</p>
							</div>

							<p class="text-sm text-ink-secondary leading-relaxed">
								{{ item.description }}
							</p>
						</div>

						<div class="flex flex-wrap gap-1.5 pt-2 border-t border-line">
							<span
								v-for="tag in item.tags"
								:key="tag"
								class="px-2.5 py-1 rounded-md text-xs font-medium bg-surface text-ink-secondary border border-line"
							>
								{{ tag }}
							</span>
						</div>
					</article>
				</div>
			</section>
		</div>
	</div>
</template>
