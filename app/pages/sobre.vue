<script setup lang="ts">
import { useHead } from '#imports'

useHead({
	title: 'Sobre',
	meta: [{
		name: 'description',
		content: 'Conheça Tiago Martins, gerente de Operações de TI no Rio de Janeiro, e sua trajetória em liderança técnica, arquitetura web e desenvolvimento frontend.',
	}],
})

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
	<div class="inner-shell profile">
		<section class="inner-hero profile-intro" aria-labelledby="profile-title">
			<div class="profile-heading">
				<p class="eyebrow">
					Tiago Martins · Rio de Janeiro
				</p>
				<h1 id="profile-title" class="inner-title">
					Sobre <em>mim.</em>
				</h1>
			</div>
			<figure class="portrait profile-portrait">
				<img
					src="/portfolio/cinema/retrato.webp"
					alt="Retrato de Tiago Martins"
					width="1408"
					height="1760"
					fetchpriority="high"
				>
			</figure>
			<div class="profile-copy">
				<p class="muted">
					Sou Tiago Martins, gerente de Operações de TI. Meu trabalho começa na infraestrutura que mantém um serviço no ar e chega até a tela de quem usa esse serviço.
				</p>
				<p>
					Lidero equipes técnicas e trabalho com arquitetura web. Uso Nuxt, Vue e Tailwind CSS para criar interfaces rápidas e acessíveis. Na rotina da equipe, combino Scrum e práticas de DevOps.
				</p>
				<div class="inner-cta profile-links">
					<a class="pill primary" href="#contato">Fale comigo</a>
					<a
						class="text-link"
						href="https://www.linkedin.com/in/tiago-martins-041b48156/"
						target="_blank"
						rel="noopener noreferrer"
					>LinkedIn <span aria-hidden="true">↗</span></a>
				</div>
			</div>
		</section>

		<section class="profile-part" aria-labelledby="work-title">
			<div class="row-label reveal">
				<span>01 / Frentes de atuação</span>
				<NuxtLink to="/projetos">
					Ver projetos <span aria-hidden="true">→</span>
				</NuxtLink>
			</div>
			<div class="work-spread">
				<figure class="intro-photo reveal">
					<img
						src="/portfolio/cinema/trabalho.webp"
						alt="Tiago trabalhando com código em seu escritório"
						width="1920"
						height="1080"
						loading="lazy"
					>
				</figure>
				<div class="work-copy">
					<h2 id="work-title" class="display reveal">
						Meu dia <em>a dia.</em>
					</h2>
					<div v-for="item in highlights" :key="item.title" class="work-line reveal">
						<h3>{{ item.title }}</h3>
						<p>{{ item.text }}</p>
					</div>
				</div>
			</div>
			<div class="stack-section reveal">
				<h3 class="eyebrow">
					Habilidades técnicas e gestão
				</h3>
				<div class="stack">
					<span v-for="skill in skills" :key="skill">{{ skill }}</span>
				</div>
			</div>
		</section>

		<section class="profile-part" aria-labelledby="education-title">
			<div class="row-label reveal">
				<span>02 / Formação</span>
				<NuxtLink to="/certificados">
					Ver certificados <span aria-hidden="true">→</span>
				</NuxtLink>
			</div>
			<h2 id="education-title" class="display reveal">
				Educação e <em>qualificações.</em>
			</h2>
			<ol class="timeline">
				<li v-for="item in education" :key="item.title" class="study reveal">
					<div class="study-period">
						<p>{{ item.period }}</p>
						<span v-if="item.status" class="mono">{{ item.status }}</span>
					</div>
					<div class="study-detail">
						<h3>{{ item.title }}</h3>
						<p class="school">
							{{ item.institution }}
						</p>
						<p>{{ item.description }}</p>
						<ul class="topics" aria-label="Temas de estudo">
							<li v-for="tag in item.tags" :key="tag">
								{{ tag }}
							</li>
						</ul>
					</div>
				</li>
			</ol>
		</section>

		<aside class="profile-after reveal" aria-label="Projeto pessoal">
			<p class="eyebrow">
				Depois do expediente
			</p>
			<p>
				Nas horas livres, conto histórias de mistério e folclore brasileiro no meu canal,
				<NuxtLink to="/#criativo">
					O Imagineiro <span aria-hidden="true">↗</span>
				</NuxtLink>
			</p>
		</aside>
	</div>
</template>

<style scoped>
.profile .profile-intro {
	display: grid;
	grid-template-columns: minmax(0, 1.14fr) minmax(0, 1fr);
	grid-template-rows: 1fr auto auto 1fr;
	gap: 0 7vw;
	padding-block: clamp(36px, 4.5vw, 72px) 0;
}
.profile-heading {
	grid-row: 2;
}
.profile .inner-title {
	font-size: clamp(58px, 8.3vw, 130px);
	line-height: 1.01;
}
.profile .profile-portrait {
	grid-column: 2;
	grid-row: 1 / -1;
	width: 100%;
	max-width: 560px;
	align-self: center;
}
.profile-copy {
	grid-column: 1;
	grid-row: 3;
	max-width: 55ch;
	animation-delay: .21s;
}
.profile-copy .muted {
	color: var(--ink);
	margin-block: 1.25em .9em;
	line-height: 1.5;
}
.profile-copy p + p,
.study-detail p,
.work-line p {
	color: var(--muted);
	line-height: 1.65;
}
.profile .profile-links {
	margin-block: 30px 0;
	gap: 28px;
}
.profile-part {
	margin-top: clamp(72px, 9vw, 145px);
}
.profile .row-label a {
	display: inline-flex;
	align-items: center;
	gap: .6em;
	min-height: 44px;
	margin-block: -12px;
}
.profile .row-label a:hover {
	color: var(--accent);
}
.work-spread {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	gap: 7vw;
	align-items: start;
}
.work-spread .intro-photo {
	aspect-ratio: 6/5;
}
.work-spread .intro-photo img {
	object-position: 73% center;
}
.profile .display {
	font-size: clamp(38px, 5.3vw, 82px);
	line-height: 1.05;
}
.work-copy .display {
	margin-bottom: 32px;
}
.work-line {
	border-top: 1px solid var(--line);
	padding-block: 23px;
}
.work-line:last-child {
	padding-bottom: 0;
}
.work-line h3,
.study-detail h3 {
	font-size: clamp(22px, 2.2vw, 34px);
	letter-spacing: -.045em;
	font-weight: 600;
	line-height: 1.16;
	margin-bottom: 8px;
}
.timeline {
	margin-top: clamp(35px, 5vw, 80px);
}
.study {
	display: grid;
	grid-template-columns: minmax(0, 3fr) minmax(0, 7fr);
	border-top: 1px solid var(--line);
	padding-block: clamp(30px, 4vw, 64px);
}
.study-period p {
	font-size: clamp(18px, 2vw, 32px);
	letter-spacing: -.045em;
}
.study-period .mono {
	color: var(--accent);
	font-size: 11px;
}
.study-detail {
	max-width: 64ch;
}
.study-detail .school {
	color: var(--accent);
	margin-bottom: 1em;
}
.topics {
	display: flex;
	flex-wrap: wrap;
	gap: 6px 20px;
	margin-top: 20px;
	font-size: 14px;
}
.topics li {
	display: inline-flex;
	align-items: center;
	gap: 8px;
}
.topics li::before {
	content: '';
	background: var(--accent);
	width: 4px;
	height: 4px;
	border-radius: 50%;
}
.profile-after {
	padding-block: clamp(40px, 6vw, 92px);
	border-top: 1px solid var(--line);
}
.profile-after p:last-child {
	max-width: 38ch;
	font-size: clamp(24px, 3.25vw, 52px);
	line-height: 1.2;
	letter-spacing: -.045em;
}
.profile-after a {
	color: var(--accent);
	font: italic 1.08em Georgia, serif;
	white-space: nowrap;
}
.profile-after a:hover {
	text-decoration: underline;
	text-underline-offset: .15em;
	text-decoration-thickness: 1px;
}
@media (max-width: 800px) {
	.profile .profile-intro,
	.work-spread,
	.study {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: auto;
		gap: 24px;
	}
	.profile .profile-portrait,
	.profile-heading,
	.profile-copy {
		grid-column: 1;
		grid-row: auto;
	}
	.profile .inner-title {
		font-size: clamp(52px, 15vw, 92px);
	}
	.profile-heading .eyebrow {
		font-size: 10px;
		margin-bottom: 12px;
	}
	.profile .profile-portrait {
		aspect-ratio: 1;
		max-width: none;
		max-height: 580px;
	}
	.profile .profile-portrait img {
		object-position: center 14%;
	}
	.profile-copy .muted {
		margin-top: 0;
	}
	.work-spread .intro-photo {
		aspect-ratio: 16/10;
	}
	.study-period {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 16px;
		align-items: center;
	}
	.profile .row-label {
		font-size: 9px;
		letter-spacing: .06em;
		gap: 8px;
	}
}
@media (min-width: 801px) and (prefers-reduced-motion: no-preference) {
	.work-spread .intro-photo {
		position: sticky;
		top: 110px;
	}
}
@media (prefers-reduced-motion: no-preference) {
	.profile-portrait img {
		animation: portrait-enter 1.2s var(--ease) both;
	}
	@supports (animation-timeline: view()) {
		.work-spread .intro-photo img {
			animation: profile-travel linear both;
			animation-timeline: view();
			animation-range: entry 0% exit 100%;
		}
	}
}
@keyframes portrait-enter {
	from { transform: scale(1.08); }
	to { transform: scale(1); }
}
@keyframes profile-travel {
	from { transform: scale(1); }
	to { transform: scale(1.13); }
}
</style>
