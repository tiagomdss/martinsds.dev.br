<script setup lang="ts">
import { computed, ref, useHead } from '#imports'
import { type Project, type ProjectCategory, useProjects } from '~/composables/useProjects'

useHead({
	title: 'Projetos',
	meta: [{ name: 'description', content: 'Portfólio de Tiago Martins: sistemas, portais de pesquisa e aplicações web, com as tecnologias e os links de cada projeto público.' }],
})

const { projects } = useProjects()
const previews: Record<string, string> = {
	'escola2025.png': 'escola',
	'astronomy.png': 'rubin',
	'wagner.png': 'wagner',
	'eafexp2025.png': 'eafexp',
	'convite100anos.png': 'convite',
	'treinamento-ntl.webp': 'treinamento-ntl',
}

function preview(img?: string) {
	if (!img)
		return undefined
	return previews[img] ? `/portfolio/cinema/projects/${previews[img]}.webp` : `/portfolio/${img}`
}

// The home presents this internal product as an illustration, never a public destination.
const hub: Omit<Project, 'href'> & { href: null } = {
	title: 'Hub NTL',
	description: 'Correio, calendário e aplicativos de trabalho no mesmo ambiente, com assinaturas em HTML e atalhos personalizados.',
	tags: ['Nuxt', 'Vue', 'TypeScript', 'MySQL'],
	category: 'Sistemas',
	year: '2026',
	href: null,
}
const catalogue = [...projects, hub].map(project => ({ ...project, image: preview(project.img) }))
type Category = 'Todos' | ProjectCategory
const categories: Category[] = ['Todos', 'Institucional', 'Sistemas', 'Produto & Web']
const activeCategory = ref<Category>('Todos')

function byCategory(category: Category) {
	return category === 'Todos' ? catalogue : catalogue.filter(p => p.category === category)
}

const filteredProjects = computed(() => byCategory(activeCategory.value))
</script>

<template>
	<div class="catalogue">
		<header class="catalogue-cover">
			<div class="catalogue-photo" aria-hidden="true">
				<img src="/portfolio/cinema/trabalho.webp" alt="" width="1920" height="1080" fetchpriority="high">
			</div>
			<div class="inner-shell">
				<div class="inner-hero">
					<p class="inner-kicker">
						Portfólio / Desenvolvimento web
					</p>
					<h1 class="inner-title">
						Projetos<em>.</em>
					</h1>
					<p class="inner-lead">
						Do portal de inscrições do CBPF ao painel de dados do Observatório Vera C. Rubin.
					</p>
				</div>
			</div>
		</header>
		<section class="work catalogue-paper" aria-label="Catálogo de projetos">
			<div class="inner-shell">
				<div class="filterbar" role="group" aria-label="Filtrar projetos por categoria">
					<button
						v-for="category in categories"
						:key="category"
						type="button"
						:aria-pressed="activeCategory === category"
						aria-controls="catalogue-results"
						@click="activeCategory = category"
					>
						{{ category }} <span class="filter-count">{{ byCategory(category).length }}</span>
					</button>
					<span class="mono" role="status" aria-atomic="true">
						{{ filteredProjects.length }} {{ filteredProjects.length === 1 ? 'PROJETO' : 'PROJETOS' }}
					</span>
				</div>
				<div id="catalogue-results" class="catalogue-grid">
					<article
						v-for="(project, index) in filteredProjects"
						:key="project.title"
						class="catalogue-entry"
						:class="{ spotlight: index === 0 && filteredProjects.length % 2 === 1 }"
					>
						<div v-if="project.image" class="art catalogue-art">
							<img
								:src="project.image"
								:class="{ 'training-preview': project.img === 'treinamento-ntl.webp' }"
								:alt="`Tela de ${project.title}`"
								:loading="index === 0 ? 'eager' : 'lazy'"
								decoding="async"
							>
						</div>
						<div v-else-if="!project.href" class="art catalogue-art hub-art" aria-hidden="true">
							<div class="mock">
								<div class="mock-bar">
									<b>Hub <span>NTL</span></b><span>Correio</span><i />
								</div>
								<div class="mock-body">
									<div class="mock-sidebar">
										<b>Pastas</b><span>Entrada</span><span>Enviados</span><span>Rascunhos</span>
									</div>
									<div class="mock-content">
										<b>Nova mensagem</b>
										<div class="mline" /><div class="mline" /><div class="mline short" />
										<div class="mock-sign">
											Assinatura HTML <span>▾</span>
										</div>
									</div>
								</div>
							</div>
							<span class="art-caption">ILUSTRAÇÃO CONCEITUAL</span>
						</div>
						<div v-else-if="project.tags.includes('Nuxt 4')" class="art catalogue-art nuxt-art" aria-hidden="true">
							<div class="nuxt-symbol">
								<svg viewBox="0 0 100 78"><path d="M3 70L40 7l36 63H3zM58 70l20-36 20 36z" stroke="currentColor" stroke-width="7" stroke-linejoin="round" fill="none" /></svg>
							</div>
							<div class="code-preview">
								<span>const</span> aprender = <b>ref</b>(true)<br>await construir(<i>'Nuxt 4'</i>)
							</div>
						</div>
						<div v-else class="art catalogue-art type-art" aria-hidden="true">
							<strong>{{ project.title === 'Site NTL' ? 'NTL' : project.title }}</strong>
						</div>
						<div class="catalogue-copy">
							<p class="entry-meta mono">
								<span>{{ project.category }}</span><span>{{ project.year }}</span>
							</p>
							<h2>{{ project.title }}</h2>
							<p class="entry-description">
								{{ project.description }}
							</p>
							<ul class="entry-tech" aria-label="Tecnologias e especialidades">
								<li v-for="tag in project.tags" :key="tag">
									{{ tag }}
								</li>
							</ul>
							<a
								v-if="project.href"
								:href="project.href"
								class="entry-link"
								:aria-label="`Visitar projeto ${project.title} em nova aba`"
								target="_blank"
								rel="noopener noreferrer"
							>
								Visitar projeto
								<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
									<path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="1.6" fill="none" />
								</svg>
							</a>
							<p v-else class="entry-private">
								Acesso restrito · Ilustração conceitual
							</p>
						</div>
					</article>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.catalogue-cover {
	position: relative;
	isolation: isolate;
	overflow: hidden;
}
.catalogue-photo {
	position: absolute;
	z-index: -1;
	inset: 0 0 0 30%;
}
.catalogue-photo img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: 65% 28%;
}
.catalogue-photo::after {
	content: '';
	position: absolute;
	inset: 0;
	background: linear-gradient(90deg, var(--bg), #121514c9 20%, transparent 65%),
		linear-gradient(0deg, #12151476, transparent 33%, transparent 66%, #121514ab);
}
.catalogue-cover .inner-lead {
	max-width: min(42vw, 42ch);
	color: #dedfd6;
}
.catalogue-paper {
	padding-block: clamp(30px, 4vw, 62px) clamp(70px, 9vw, 144px);
}
.filter-count {
	margin-left: .4em;
	font: 11px ui-monospace, monospace;
}
.catalogue-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: clamp(36px, 5vw, 85px) clamp(24px, 3vw, 52px);
}
.catalogue-entry {
	position: relative;
	min-width: 0;
}
.catalogue-entry .catalogue-art {
	width: 100%;
	height: auto;
	aspect-ratio: 16 / 10;
}
.catalogue-entry .catalogue-art img {
	min-height: 0;
}
.catalogue-entry .training-preview {
	object-position: center top;
}
.catalogue-entry .type-art {
	background: repeating-radial-gradient(circle at 86% 112%, transparent 0 16px, #d8e6ec24 17px 18px), #162b3e;
	color: var(--paper);
	font-size: clamp(34px, 8vw, 120px);
	letter-spacing: -.07em;
}
.catalogue-entry .entry-meta {
	display: flex;
	justify-content: space-between;
	padding-block: 22px 15px;
	border-bottom: 1px solid var(--line);
	color: var(--muted);
	font-size: 11px;
	text-transform: uppercase;
}
.catalogue-copy h2 {
	margin-block: 19px 12px;
	font-weight: 630;
	letter-spacing: -.055em;
	font-size: clamp(27px, 3vw, 48px);
	overflow-wrap: anywhere;
}
.catalogue-copy .entry-description {
	max-width: 52ch;
	font-size: clamp(15px, 1.2vw, 18px);
	line-height: 1.55;
	color: var(--muted);
}
.entry-tech {
	display: flex;
	flex-wrap: wrap;
	gap: .35rem 1rem;
	margin-block: 18px 8px;
	font: 12px/1.6 ui-monospace, monospace;
	color: var(--accent);
}
.catalogue-copy .entry-link, .catalogue-copy .entry-private {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	min-height: 44px;
	font-size: 14px;
	font-weight: 650;
}
.entry-link::after {
	content: '';
	position: absolute;
	inset: 0;
	z-index: 3;
}
.entry-link svg {
	transition: transform .3s var(--ease);
}
.catalogue-entry:focus-within .entry-link {
	text-decoration: underline;
}
@media (min-width: 801px) {
	.spotlight {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
		align-items: center;
		gap: 5vw;
		padding-bottom: 4vw;
		border-bottom: 1px solid var(--line);
	}
	.spotlight .entry-meta {
		padding-top: 0;
	}
	.spotlight h2 {
		font-size: clamp(34px, 4vw, 68px);
	}
}
@media (max-width: 800px) {
	.catalogue-grid {
		grid-template-columns: minmax(0, 1fr);
	}
	.catalogue-photo {
		inset: 0;
	}
	.catalogue-photo img {
		object-position: 76% 12%;
	}
	.catalogue-photo::after {
		background: linear-gradient(0deg, var(--bg) 0%, #121514cd 33%, transparent 77%, #121514ac 100%),
			linear-gradient(90deg, #1215149e, transparent 90%);
	}
	.catalogue-cover .inner-hero {
		padding-top: clamp(210px, 54vw, 330px);
	}
	.catalogue-cover .inner-lead {
		max-width: 37ch;
	}
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
	.catalogue-entry:has(.entry-link):hover .catalogue-art img {
		transform: scale(1.055);
	}
	.catalogue-entry:hover .entry-link svg {
		transform: translate(3px, -3px);
	}
	.catalogue-entry:hover .entry-link {
		color: var(--accent);
	}
}
@media (prefers-reduced-motion: no-preference) {
	.catalogue-photo img {
		animation: frame-settle 1.4s var(--ease) both;
	}
	.catalogue-entry {
		animation: enter-entry .55s var(--ease) both;
	}
	@supports (animation-timeline: view()) {
		.catalogue-entry .catalogue-art {
			animation: open-frame linear both;
			animation-timeline: view();
			animation-range: entry 0% entry 55%;
		}
	}
}
@keyframes frame-settle {
	from { transform: scale(1.06); }
}
@keyframes enter-entry {
	from { opacity: .25; transform: translateY(14px); }
}
@keyframes open-frame {
	from { clip-path: inset(6% 7% 0); }
	to { clip-path: inset(0); }
}
</style>
