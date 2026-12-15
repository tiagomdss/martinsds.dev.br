<script setup lang="ts">
import { computed, ref, useHead } from '#imports'

useHead({
	title: 'Certificados',
	meta: [{ name: 'description', content: 'Cursos e certificações de Tiago Martins em desenvolvimento web, infraestrutura e gestão ágil. Consulte por tema e plataforma.' }],
})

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

// Keep each archive number stable as the visitor switches platforms.
const archive = tecnologias.map((cert, index) => ({
	...cert,
	number: String(index + 1).padStart(2, '0'),
}))

const filteredCerts = computed(() => {
	if (activePlatform.value === 'Todas')
		return archive
	return archive.filter(t => t.plataforma === activePlatform.value)
})

function countByPlatform(platform: 'Todas' | Platform) {
	if (platform === 'Todas')
		return tecnologias.length
	return tecnologias.filter(t => t.plataforma === platform).length
}
</script>

<template>
	<div class="inner-shell cert-archive">
		<header class="inner-hero cert-hero">
			<div class="cert-intro">
				<p class="inner-kicker">
					Portfólio / Formação contínua
				</p>
				<h1 class="inner-title cert-title">
					Certificados<em>.</em>
				</h1>
				<p class="inner-lead">
					Do código à gestão de equipes. Aqui reúno meus cursos e certificações em desenvolvimento web, infraestrutura e métodos ágeis.
				</p>
			</div>

			<div class="cert-figures">
				<svg class="cert-engraving" aria-hidden="true" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width=".35">
					<ellipse v-for="i in 36" :key="i" rx="96" ry="58" :transform="`rotate(${i * 5})`" />
				</svg>
				<dl class="cert-totals">
					<div>
						<dt class="mono">
							Certificados
						</dt>
						<dd>{{ tecnologias.length }}</dd>
					</div>
					<div>
						<dt class="mono">
							Plataformas
						</dt>
						<dd>{{ String(platforms.length - 1).padStart(2, '0') }}</dd>
					</div>
				</dl>
			</div>
		</header>

		<section class="inner-section cert-catalog" aria-label="Cursos e certificações">
			<div class="cert-toolbar">
				<div class="inner-filter cert-filter" role="group" aria-label="Filtrar certificados por plataforma">
					<button
						v-for="platform in platforms"
						:key="platform"
						type="button"
						:aria-pressed="activePlatform === platform"
						aria-controls="lista-certificados"
						@click="activePlatform = platform"
					>
						{{ platform }}
						<span>{{ countByPlatform(platform) }}</span>
					</button>
				</div>
				<p class="mono cert-status" role="status" aria-atomic="true">
					<span class="sr-only">{{ activePlatform }}:</span>
					{{ filteredCerts.length }} de {{ tecnologias.length }}
				</p>
			</div>

			<ol id="lista-certificados" :key="activePlatform" class="cert-list" role="list">
				<li
					v-for="(cert, index) in filteredCerts"
					:key="cert.number"
					class="cert-entry reveal"
					:style="{ '--delay': `${(index % 6) * 25}ms` }"
				>
					<span class="mono cert-index" aria-hidden="true">{{ cert.number }}</span>
					<Icon :name="cert.icon" class="cert-icon" aria-hidden="true" />
					<span class="cert-name">{{ cert.nome }}</span>
					<span class="mono cert-platform">{{ cert.plataforma }}</span>
				</li>
			</ol>
			<NuxtLink to="/sobre" class="text-link cert-more">
				Conheça minha formação acadêmica <span aria-hidden="true">→</span>
			</NuxtLink>
		</section>
	</div>
</template>

<style scoped>
.cert-archive .cert-hero {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(255px, 31%);
	align-items: center;
	gap: clamp(26px, 4vw, 80px);
}
.cert-intro {
	min-width: 0;
}
.cert-intro .cert-title {
	font-size: clamp(48px, 8.65vw, 156px);
}
.cert-figures {
	position: relative;
	isolation: isolate;
	display: grid;
	place-items: center;
}
.cert-engraving {
	position: absolute;
	z-index: -1;
	width: min(100%, 355px);
	color: var(--accent);
	opacity: .3;
	pointer-events: none;
	mask-image: radial-gradient(circle, transparent 33%, black 47%);
}
.cert-totals {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: clamp(30px, 3.3vw, 72px);
	text-align: center;
}
.cert-totals div {
	display: flex;
	flex-direction: column-reverse;
	align-items: center;
	gap: 12px;
}
.cert-totals dt.mono {
	font-size: 10px;
	color: var(--muted);
}
.cert-totals dd {
	font-family: Georgia, 'Times New Roman', serif;
	font-style: italic;
	font-variant-numeric: lining-nums;
	font-size: clamp(58px, 6.5vw, 110px);
	line-height: .98;
	letter-spacing: -.075em;
	color: var(--accent);
	padding-right: .08em;
}
.cert-archive .cert-catalog {
	padding-top: clamp(12px, 2vw, 28px);
}
.cert-toolbar {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 16px;
	margin-bottom: clamp(20px, 3vw, 40px);
}
.cert-toolbar .cert-filter {
	margin: 0;
}
.cert-toolbar .cert-filter button {
	font-size: 14px;
	padding-inline: 13px;
}
.cert-filter button span {
	font-size: .82em;
	font-variant-numeric: tabular-nums;
	margin-left: 4px;
	opacity: .85;
}
.cert-toolbar .cert-status {
	color: var(--muted);
	font-size: 11px;
}
.cert-list {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	column-gap: clamp(36px, 6vw, 110px);
}
.cert-entry {
	display: grid;
	grid-template-columns: 2ch 1.25em minmax(0, 1fr) auto;
	gap: clamp(12px, 1.4vw, 26px);
	align-items: center;
	border-top: 1px solid var(--line);
	padding: clamp(20px, 2vw, 34px) 0;
}
.cert-entry .cert-index,
.cert-entry .cert-platform {
	color: var(--muted);
	font-size: 11px;
	font-variant-numeric: tabular-nums;
	letter-spacing: .08em;
}
.cert-icon {
	font-size: 1.25em;
	color: var(--accent);
}
.cert-name {
	font-size: clamp(20px, 1.85vw, 34px);
	font-weight: 530;
	line-height: 1.2;
	letter-spacing: -.045em;
	overflow-wrap: anywhere;
}
.cert-catalog .cert-more {
	margin-top: clamp(38px, 5vw, 80px);
}
@media (hover: hover) and (pointer: fine) {
	.cert-entry:hover {
		border-color: var(--accent);
	}
	.cert-entry:hover .cert-name {
		color: var(--accent);
	}
}
@media (max-width: 900px) {
	.cert-archive .cert-hero {
		grid-template-columns: 1fr;
	}
	.cert-intro .cert-title {
		font-size: 13vw;
	}
	.cert-figures {
		justify-items: start;
		margin-block: 10px;
	}
	.cert-totals {
		gap: 42px;
		text-align: left;
	}
	.cert-totals div {
		align-items: start;
		gap: 6px;
	}
	.cert-engraving {
		right: -3%;
		width: min(30vw, 160px);
	}
	.cert-list {
		grid-template-columns: 1fr;
	}
}
@media (max-width: 540px) {
	.cert-toolbar {
		gap: 14px;
	}
	.cert-toolbar .cert-filter {
		gap: 7px;
	}
	.cert-toolbar .cert-filter button {
		font-size: 13px;
		padding-inline: 10px;
	}
	.cert-entry {
		gap: 10px;
		grid-template-columns: 1.25em 1.25em minmax(0, 1fr) auto;
	}
	.cert-entry .cert-platform {
		font-size: 10px;
		letter-spacing: .05em;
	}
	.cert-name {
		font-size: clamp(16px, 4.7vw, 21px);
	}
}
@media (prefers-reduced-motion: no-preference) {
	.cert-engraving {
		animation: engrave 1.7s var(--ease) backwards;
	}
	.cert-totals div {
		animation: lift .75s .15s var(--ease) backwards;
	}
	.cert-totals div + div {
		animation-delay: .23s;
	}
	.cert-list .cert-entry.reveal {
		transition: opacity .45s var(--delay) var(--ease), transform .6s var(--delay) var(--ease), border-color .22s;
	}
	.cert-name {
		transition: color .22s;
	}
}
@keyframes engrave {
	from {
		opacity: 0;
		transform: rotate(-24deg) scale(.85);
	}
}
@keyframes lift {
	from {
		opacity: 0;
		transform: translateY(13px);
	}
}
</style>
