<script setup lang="ts">
import { useHead, useProjects } from '#imports'

useHead({
	title: 'Gerente de Operação de TI',
})

const { projects } = useProjects()

const certificates = [
	['Scrum Master', 'CertiProf'],
	['Agile Leader', 'CertiProf'],
	['Nuxt', 'Udemy'],
	['Vue', 'Alura'],
	['TypeScript', 'Udemy'],
	['Tailwind CSS', 'Origamid'],
]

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
		<section class="portfolio-hero border-b border-line">
			<div class="mx-auto grid max-w-6xl items-center gap-8 px-6 py-9 lg:grid-cols-[1.45fr_1fr] lg:gap-12 lg:px-8 lg:py-14">
				<div class="min-w-0">
					<p class="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--hero-red)]">
						Operações de TI · Engenharia frontend
					</p>
					<h1 class="text-[clamp(2.35rem,6vw,4.55rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-ink lg:text-[clamp(2.7rem,5.1vw,4.55rem)]">
						Gerente de<br class="hidden sm:block"> <span class="text-accent">Operações de&nbsp;TI</span>
					</h1>
					<p class="mb-6 mt-5 max-w-[38ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
						Sou Tiago Martins. Meu trabalho vai da infraestrutura ao frontend: manter serviços confiáveis e tornar sistemas mais simples pra quem usa.
					</p>
					<div class="flex flex-wrap gap-2.5">
						<a href="#projects" class="btn-press inline-flex min-h-11 items-center rounded bg-[#1744bc] px-4 text-sm font-semibold text-white hover:bg-[#13358e]">Ver projetos</a>
						<a href="#contato" class="btn-press inline-flex min-h-11 items-center rounded border border-line bg-surface px-4 text-sm font-semibold text-ink hover:border-accent">Falar comigo</a>
					</div>
					<div class="mt-2 flex flex-wrap gap-x-4 text-sm text-ink-secondary">
						<a
							v-for="social in socialLinks"
							:key="social.label"
							:href="social.href"
							:target="social.external ? '_blank' : undefined"
							:rel="social.external ? 'noopener noreferrer' : undefined"
							class="inline-flex min-h-10 items-center hover:text-accent hover:underline"
						>{{ social.label }}</a>
					</div>
				</div>

				<figure class="portfolio-portrait relative m-0 aspect-[1.7] w-full max-w-[385px] justify-self-center overflow-hidden rounded border border-line-strong bg-surface shadow-card sm:aspect-[.94] lg:justify-self-end">
					<img
						src="/tiago.jpg"
						alt="Retrato de Tiago Martins"
						width="480"
						height="600"
						fetchpriority="high"
						class="h-full w-full object-cover object-[center_39%]"
					>
					<figcaption class="absolute inset-x-2 bottom-2 flex items-center justify-between gap-3 rounded border border-line bg-surface/90 px-3 py-2 text-sm text-ink backdrop-blur-md">
						<span><strong class="font-semibold">Tiago Martins</strong><br><span class="text-xs text-ink-secondary">Rio de Janeiro, Brasil</span></span>
						<span class="hidden text-xs text-accent sm:inline">Liderança técnica</span>
					</figcaption>
				</figure>
			</div>
		</section>

		<section id="projects" aria-labelledby="portfolio-projects" class="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
			<div class="mb-6 flex flex-wrap items-end justify-between gap-3">
				<div>
					<p class="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--hero-red)]">Portfólio</p>
					<h2 id="portfolio-projects" class="text-3xl font-semibold tracking-tight sm:text-4xl">Projetos selecionados</h2>
				</div>
				<NuxtLink to="/projetos" class="text-sm font-semibold text-accent hover:underline">Ver todos ({{ projects.length }})</NuxtLink>
			</div>
			<div class="grid gap-5 md:grid-cols-2">
				<article class="overflow-hidden rounded-md border border-line bg-surface">
					<div class="h-44 overflow-hidden border-b border-line bg-surface-subtle sm:h-52">
						<img src="/portfolio/escola2025.png" alt="Página da Escola do CBPF 2025" loading="lazy" decoding="async" class="h-full w-full object-cover object-top">
					</div>
					<div class="p-5 sm:p-6">
						<p class="mb-2 text-sm text-accent">Sistema institucional · CBPF</p>
						<h3 class="text-xl font-semibold">Escola do CBPF</h3>
						<p class="mt-2 text-ink-secondary">Inscrição e escolha de cursos por horário em um só fluxo para os participantes da Escola.</p>
						<details class="mt-4 border-t border-line pt-3">
							<summary class="cursor-pointer text-sm font-semibold text-accent">Ver estudo de caso</summary>
							<p class="mt-3 text-sm leading-relaxed text-ink-secondary">Estruturei a inscrição com escolha de cursos por horário, regras de seleção e confirmação no mesmo fluxo.</p>
							<a href="https://escola.cbpf.br/" class="mt-3 inline-block text-sm text-accent underline">Visitar Escola do CBPF</a>
						</details>
					</div>
				</article>
				<article class="overflow-hidden rounded-md border border-line bg-surface">
					<div class="relative grid h-44 place-items-center border-b border-line bg-gradient-to-br from-[#142655] via-[#234fb0] to-[#722845] sm:h-52" aria-hidden="true">
						<div class="w-3/4 max-w-sm overflow-hidden rounded border border-white/30 bg-[#edf2ff] shadow-lg">
							<div class="bg-[#0D1B3F] px-4 py-2 text-xs text-white">Hub NTL · Correio</div>
							<div class="grid h-[5.5rem] grid-cols-[1fr_2fr]">
								<div class="space-y-2 bg-[#dbe6ff] p-3">
									<div class="h-1.5 rounded bg-[#adbfdf]" /><div class="h-1.5 w-3/4 rounded bg-[#adbfdf]" />
								</div>
								<div class="space-y-2.5 p-3">
									<div class="h-1.5 rounded bg-[#bdcdeb]" /><div class="h-1.5 w-4/5 rounded bg-[#bdcdeb]" /><div class="h-1.5 w-3/5 rounded bg-[#bdcdeb]" />
								</div>
							</div>
						</div>
						<span class="absolute bottom-2 right-2 text-xs text-white">Ilustração, sem dados reais</span>
					</div>
					<div class="p-5 sm:p-6">
						<p class="mb-2 text-sm text-accent">Ambiente de trabalho · NTL</p>
						<h3 class="text-xl font-semibold">Hub NTL</h3>
						<p class="mt-2 text-ink-secondary">Escrita sem a caixa de entrada ao lado, navegação de pastas no notebook e gestão de assinaturas no próprio Correio.</p>
						<details class="mt-4 border-t border-line pt-3">
							<summary class="cursor-pointer text-sm font-semibold text-accent">Ver estudo de caso</summary>
							<p class="mt-3 text-sm leading-relaxed text-ink-secondary">Reorganizei o espaço de escrita e a troca entre Correio, Calendário e Contatos. Também refinei a importação de assinaturas HTML para preservar seu formato.</p>
						</details>
					</div>
				</article>
			</div>
		</section>

		<section aria-labelledby="portfolio-about" class="mx-auto grid max-w-6xl gap-7 border-t border-line px-6 py-12 lg:grid-cols-2 lg:gap-12 lg:px-8">
			<div>
				<p class="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--hero-red)]">Como eu atuo</p>
				<h2 id="portfolio-about" class="text-3xl font-semibold tracking-tight sm:text-4xl">Da infraestrutura à experiência de uso.</h2>
				<p class="mt-4 max-w-[48ch] text-ink-secondary">Um sistema não termina quando entra no ar: ele precisa continuar confiável e fazer sentido para quem usa.</p>
			</div>
			<dl class="divide-y divide-line border-y border-line">
				<div v-for="pillar in pillars" :key="pillar.title" class="py-3">
					<dt class="font-semibold">{{ pillar.title }}</dt>
					<dd class="mt-1 text-sm leading-relaxed text-ink-secondary">{{ pillar.description }}</dd>
				</div>
			</dl>
		</section>

		<section aria-labelledby="portfolio-certificates" class="mx-auto max-w-6xl border-t border-line px-6 py-12 lg:px-8">
			<div class="mb-5 flex flex-wrap items-end justify-between gap-3">
				<div>
					<p class="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--hero-red)]">Formação contínua</p>
					<h2 id="portfolio-certificates" class="text-3xl font-semibold tracking-tight sm:text-4xl">Certificados em destaque</h2>
				</div>
				<NuxtLink to="/certificados" class="text-sm font-semibold text-accent hover:underline">Ver todos os certificados</NuxtLink>
			</div>
			<ul class="grid gap-px overflow-hidden rounded border border-line bg-surface-subtle sm:grid-cols-2 lg:grid-cols-3">
				<li v-for="[name, platform] in certificates" :key="name" class="flex items-center justify-between gap-3 bg-surface px-4 py-3">
					<span class="text-sm font-semibold">{{ name }}</span>
					<span class="text-xs text-ink-secondary">{{ platform }}</span>
				</li>
			</ul>
		</section>

		<!-- Stack -->
		<section class="max-w-6xl mx-auto px-6 lg:px-8 pb-24">
			<div class="rounded-md border border-line glass-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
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
						class="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-line bg-surface text-xs font-medium text-ink-secondary"
					>
						<Icon :name="item.icon" class="w-3.5 h-3.5 text-ink" />
						<span>{{ item.name }}</span>
					</span>
				</div>
			</div>
		</section>
	</div>
</template>
