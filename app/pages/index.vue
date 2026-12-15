<script setup lang="ts">
import { useHead } from '#imports'
import { onMounted, onUnmounted, ref } from 'vue'
import { mountCinemaMotion } from '~/utils/mountCinemaMotion.js'

definePageMeta({ layout: false, pageTransition: false })
useHead({
	title: 'Tecnologia e imaginação',
	meta: [{ name: 'description', content: 'Tiago Martins — Operações de TI, engenharia frontend e criação digital.' }],
})

const currentYear = new Date().getFullYear()
const home = ref<HTMLElement | null>(null)
let dispose: (() => void) | undefined

onMounted(() => {
	if (home.value)
		dispose = mountCinemaMotion(home.value)
})
onUnmounted(() => dispose?.())
</script>

<template>
	<div ref="home" class="cinema-home">
		<a class="skip" href="#projetos">Pular para o conteúdo</a>
		<div class="reading-progress" aria-hidden="true">
			<span />
		</div>
		<header id="nav" class="nav">
			<a class="brand" href="#inicio" aria-label="Tiago Martins, início"><span class="mark" aria-hidden="true"><svg viewBox="0 0 36 36"><path d="M2 6h22v4h-9v20h-4V10H2zm17 7h4l5 8 5-8h4v17h-4V19l-5 8-5-8v11h-4z" fill="currentColor" /></svg></span><span>TIAGO<br>MARTINS</span></a>
			<nav id="nav-links" aria-label="Navegação principal">
				<a href="#projetos">Projetos</a><a href="#sobre">Sobre</a><a href="#criativo">O Imagineiro</a><a class="nav-contact" href="#contato">Contato</a>
			</nav>
			<button class="menu-toggle" aria-controls="nav-links" aria-expanded="false" aria-label="Abrir menu">
				<span /><span />
			</button>
		</header>
		<main>
			<section id="inicio" class="hero-scene" aria-label="Apresentação">
				<div class="hero-pin">
					<div class="hero-media" aria-hidden="true">
						<picture><source media="(max-width:700px)" srcset="/portfolio/cinema/hero-mobile.webp"><img src="/portfolio/cinema/hero.webp" alt="" fetchpriority="high" width="1920" height="1080"></picture>
					</div>
					<div class="hero-shade" /><div class="grain" aria-hidden="true" />
					<div class="hero-cross" aria-hidden="true">
						<span /><span />
					</div>
					<div class="hero-meta">
						<span><i /> RIO DE JANEIRO, BRASIL</span><span>PORTFÓLIO / {{ currentYear }}</span>
					</div>
					<div class="hero-content">
						<p class="eyebrow enter">
							OPERAÇÕES DE TI &amp; ENGENHARIA FRONTEND
						</p>
						<h1 class="hero-title">
							<span class="line"><span>Tiago</span></span><span class="line"><span>Martins<span class="dot">.</span></span></span>
						</h1>
						<p class="hero-sub enter">
							Da infraestrutura à experiência de uso.<br>Construindo sistemas para pessoas reais.
						</p>
						<a class="pill primary enter" href="#projetos">Explorar projetos <span class="tiny-icon" aria-hidden="true">⌄</span></a>
					</div>
					<div class="hero-end" aria-hidden="true">
						<span>01 / 05</span><span>ROLE PARA EXPLORAR <b /></span>
					</div>
				</div>
			</section>
			<section class="intro section-pad" aria-label="Visão profissional">
				<div class="row-label reveal">
					<span>01 / PERSPECTIVA</span><span>TECNOLOGIA COM PROPÓSITO</span>
				</div>
				<div class="intro-grid">
					<div class="intro-photo reveal">
						<img src="/portfolio/cinema/perfil.webp" alt="Tiago em perfil, diante das janelas de um escritório" loading="lazy" width="1920" height="1080"><span>ESTRATÉGIA · OPERAÇÃO · PRODUTO</span>
					</div>
					<div class="intro-text">
						<p class="eyebrow reveal">
							O QUE MOVE MEU TRABALHO
						</p><h2 class="display reveal">
							Sistemas que<br>funcionam.<br><em>Pessoas que importam.</em>
						</h2><p class="muted reveal">
							Lidero operações de TI, conectando infraestrutura, engenharia frontend e gestão de entregas. Meu foco é tornar serviços confiáveis, interfaces intuitivas e processos sustentáveis.
						</p><div class="small-rule reveal">
							<span>INFRAESTRUTURA</span><span>WEB</span><span>GESTÃO</span>
						</div>
					</div>
				</div>
			</section>
			<section id="projetos" class="work section-pad">
				<div class="row-label reveal">
					<span>02 / TRABALHOS SELECIONADOS</span><span>2024 — 2026</span>
				</div>
				<div class="section-head">
					<h2 class="display reveal">
						Ideias em<br><em>produção.</em>
					</h2><p class="muted reveal">
						Projetos que conectam pessoas, dados e tecnologia. Da pesquisa científica aos sistemas do dia a dia.
					</p>
				</div>
				<div class="filterbar reveal" aria-label="Filtrar projetos">
					<button data-filter="all" aria-pressed="true">
						Todos
					</button><button data-filter="Institucional" aria-pressed="false">
						Institucional
					</button><button data-filter="Sistemas" aria-pressed="false">
						Sistemas
					</button><button data-filter="Web" aria-pressed="false">
						Produto &amp; Web
					</button><span id="work-count" class="mono" aria-live="polite">7 PROJETOS</span>
				</div>
				<div id="work-grid" class="work-grid">
					<article class="project lead reveal" data-category="Institucional">
						<button class="project-open" data-project="escola" aria-label="Ver detalhes de Escola do CBPF">
							<div class="art escola-art">
								<img src="/portfolio/cinema/projects/escola.webp" alt="Captura do portal Escola do CBPF" loading="lazy" width="1440" height="900"><span class="art-caption">PORTAL DE INSCRIÇÕES</span>
							</div><div class="card-meta">
								<span class="mono">CBPF &nbsp; / &nbsp; 2025</span><span class="category">Institucional</span>
							</div><div class="card-name">
								<h3>Escola do CBPF</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Inscrição, seleção de cursos e confirmação num único fluxo.</p>
						</button>
					</article>
					<article class="project lead reveal" data-category="Sistemas">
						<button class="project-open" data-project="hub" aria-label="Ver detalhes de Hub NTL">
							<div class="art hub-art">
								<div class="mock">
									<div class="mock-bar">
										<b>Hub <span>NTL</span></b><span>Correio</span><i />
									</div><div class="mock-body">
										<div class="mock-sidebar">
											<b>Caixas de entrada</b><span>Entrada</span><span>Enviados</span><span>Rascunhos</span><span>Assinaturas</span>
										</div><div class="mock-content">
											<b>Nova mensagem</b><div class="mline" /><div class="mline" /><div class="mline short" /><div class="mock-sign">
												Assinatura HTML <span>▾</span>
											</div><div class="m-send">
												Enviar
											</div>
										</div>
									</div>
								</div><span class="art-caption">ILUSTRAÇÃO DO PRODUTO</span>
							</div><div class="card-meta">
								<span class="mono">NTL &nbsp; / &nbsp; 2026</span><span class="category">Sistemas</span>
							</div><div class="card-name">
								<h3>Hub NTL</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Um sistema de sistemas para correio, calendário e ferramentas de trabalho.</p>
						</button>
					</article>
					<article class="project reveal" data-category="Sistemas">
						<button class="project-open" data-project="rubin" aria-label="Ver detalhes de Rubin Transients">
							<div class="art">
								<img src="/portfolio/cinema/projects/rubin.webp" alt="Dashboard astronômico Rubin Transients" loading="lazy" width="1440" height="900"><span class="art-caption">VISUALIZAÇÃO DE DADOS</span>
							</div><div class="card-meta">
								<span class="mono">CBPF / 2025</span><span class="category">Sistemas</span>
							</div><div class="card-name">
								<h3>Rubin Transients</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Visualização de dados astronômicos do observatório Vera C. Rubin.</p>
						</button>
					</article>
					<article class="project reveal" data-category="Web">
						<button class="project-open" data-project="nuxt" aria-label="Ver detalhes de Treinamento Nuxt 4">
							<div class="art nuxt-art">
								<div class="nuxt-symbol" aria-hidden="true">
									<svg viewBox="0 0 100 78"><path d="M3 70L40 7l36 63H3zM58 70l20-36 20 36z" stroke="currentColor" stroke-width="7" stroke-linejoin="round" fill="none" /></svg>
								</div><div class="code-preview">
									<span>const</span> aprender = <b>ref</b>(true)<br>await construir(<i>'Nuxt 4'</i>)
								</div><span class="art-caption">PLATAFORMA DE ENSINO</span>
							</div><div class="card-meta">
								<span class="mono">WEB / 2025</span><span class="category">Produto &amp; Web</span>
							</div><div class="card-name">
								<h3>Treinamento Nuxt 4</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Ensino interativo de Nuxt 4, com documentação e exemplos práticos.</p>
						</button>
					</article>
					<article class="project reveal" data-category="Institucional">
						<button class="project-open" data-project="eafexp" aria-label="Ver detalhes de EAFExp 2025">
							<div class="art">
								<img src="/portfolio/cinema/projects/eafexp.webp" alt="Sistema do evento EAFExp 2025" loading="lazy" width="1440" height="900"><span class="art-caption">GESTÃO CIENTÍFICA</span>
							</div><div class="card-meta">
								<span class="mono">CBPF / 2025</span><span class="category">Institucional</span>
							</div><div class="card-name">
								<h3>EAFExp 2025</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Gestão de evento científico, submissão e networking.</p>
						</button>
					</article>
					<article class="project reveal" data-category="Web">
						<button class="project-open" data-project="wagner" aria-label="Ver detalhes de portfólio Wagner Calazans">
							<div class="art">
								<img src="/portfolio/cinema/projects/wagner.webp" alt="Portfólio Wagner Calazans" loading="lazy" width="1440" height="900"><span class="art-caption">PORTFÓLIO WEB</span>
							</div><div class="card-meta">
								<span class="mono">WEB / 2025</span><span class="category">Produto &amp; Web</span>
							</div><div class="card-name">
								<h3>Wagner Calazans</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Portfólio interativo de administração de sistemas Linux.</p>
						</button>
					</article>
					<article class="project reveal" data-category="Institucional">
						<button class="project-open" data-project="convite" aria-label="Ver detalhes de Convite 75 anos">
							<div class="art">
								<img src="/portfolio/cinema/projects/convite.webp" alt="Página do convite dos 75 anos do CBPF" loading="lazy" width="1440" height="900"><span class="art-caption">EXPERIÊNCIA INTERATIVA</span>
							</div><div class="card-meta">
								<span class="mono">CBPF / 2024</span><span class="category">Institucional</span>
							</div><div class="card-name">
								<h3>Convite 75 anos</h3><span class="project-plus" aria-hidden="true">+</span>
							</div><p>Landing page comemorativa, com animações interativas.</p>
						</button>
					</article>
				</div>
				<p class="work-foot reveal">
					<NuxtLink to="/projetos" class="text-link">
						Ver o catálogo completo do portfólio atual
					</NuxtLink>
				</p>
			</section>
			<section id="sobre" class="about section-pad">
				<div class="row-label reveal">
					<span>03 / SOBRE</span><span>HUMANO POR TRÁS DA TELA</span>
				</div>
				<div class="about-grid">
					<div class="portrait reveal">
						<img src="/portfolio/cinema/retrato.webp" alt="Retrato editorial de Tiago Martins" width="1408" height="1760" loading="lazy"><div class="portrait-caption">
							<span>TIAGO MARTINS</span><span>RIO / BR</span>
						</div>
					</div>
					<div class="about-copy">
						<p class="eyebrow reveal">
							LIDERANÇA TÉCNICA
						</p><h2 class="display reveal">
							Sempre em<br><em>movimento.</em>
						</h2><p class="muted reveal">
							Gerente de Operações de TI, com atuação em sistemas de informação, arquitetura web e liderança técnica. Gosto de unir a visão estratégica da operação ao cuidado com os detalhes de cada experiência.
						</p><div class="pillars">
							<details class="reveal" open>
								<summary>Operações de TI <span>+</span></summary><p>Infraestrutura, disponibilidade, performance e continuidade de serviços críticos.</p>
							</details>
							<details class="reveal">
								<summary>Engenharia frontend <span>+</span></summary><p>Nuxt, Vue, TypeScript e Tailwind, com foco em acessibilidade e performance.</p>
							</details>
							<details class="reveal">
								<summary>Gestão ágil e DevOps <span>+</span></summary><p>Scrum, liderança técnica, CI/CD, logging e monitoramento.</p>
							</details>
						</div>
					</div>
				</div>
				<div class="stack-section reveal">
					<p class="eyebrow">
						FERRAMENTAS DO DIA A DIA
					</p><div class="stack">
						<span>Nuxt</span><span>Vue.js</span><span>TypeScript</span><span>Tailwind CSS</span><span>Node.js</span><span>Java</span><span>PHP</span><span>MySQL</span><span>MongoDB</span><span>Git</span>
					</div>
				</div>
				<div class="career-grid reveal">
					<div>
						<p class="eyebrow">
							FORMAÇÃO
						</p><h3>MBA em Gestão de TI</h3><p>Universidade Veiga de Almeida · 2026 – presente</p><h3>Gestão de Tecnologia da Informação</h3><p>Graduação · 2018 – 2020</p>
					</div><div>
						<p class="eyebrow">
							CERTIFICAÇÕES E CURSOS
						</p><div class="certs">
							<span>Scrum Master · CertiProf</span><span>Agile Leader · CertiProf</span><span>Nuxt · Udemy</span><span>Vue · Alura</span><span>TypeScript · Udemy</span><span>Tailwind CSS · Origamid</span>
						</div><NuxtLink to="/certificados" class="text-link">
							Ver certificados
						</NuxtLink>
					</div>
				</div>
			</section>
			<section id="criativo" class="creative-scene">
				<div class="creative-pin">
					<div class="creative-photo">
						<img src="/portfolio/cinema/criativo.webp" alt="Tiago Martins em seu estúdio criativo" loading="lazy" width="1920" height="1080">
					</div><div class="creative-overlay" /><div class="creative-orbit" aria-hidden="true">
						<svg viewBox="0 0 400 400"><defs><linearGradient id="ring"><stop stop-color="#e8aa63" /><stop offset="1" stop-color="#e8aa63" stop-opacity="0" /></linearGradient></defs><circle cx="200" cy="200" r="186" stroke="url(#ring)" stroke-width="1" fill="none" /><circle cx="200" cy="200" r="155" stroke="#b97948" stroke-dasharray="2 14" fill="none" /><path d="M200 110c-50 0-90 40-90 90s40 90 90 90 64-34 64-68-32-61-64-61-44 23-44 39 22 33 44 33" fill="none" stroke="#efb06c" stroke-width="3" stroke-linecap="round" /></svg>
					</div>
					<div class="creative-copy">
						<p class="eyebrow">
							04 / DEPOIS DO EXPEDIENTE
						</p><h2>O<br><em>Imagineiro.</em></h2><p>Quando a tecnologia encontra a imaginação. Histórias brasileiras de mistério, folclore e terror, criadas com direção visual, som e animação.</p><div class="creative-links">
							<a class="pill primary" href="https://www.instagram.com/oimagineiro/" target="_blank" rel="noopener noreferrer">Conheça o canal</a><a class="text-link" href="https://www.tiktok.com/@oimagineiro" target="_blank" rel="noopener noreferrer">TikTok</a>
						</div>
					</div>
					<div class="scene-footer">
						<span>STORYTELLING · ANIMAÇÃO · SOM</span><span>UM PROJETO PESSOAL</span>
					</div>
				</div>
			</section>
			<section class="gallery section-pad" aria-label="Galeria editorial">
				<div class="row-label reveal">
					<span>O MESMO OLHAR, NOVOS ÂNGULOS</span><span>RETRATOS EDITORIAIS</span>
				</div>
				<div class="gallery-grid">
					<figure class="reveal">
						<img src="/portfolio/cinema/trabalho.webp" alt="Tiago trabalhando com código em seu escritório" loading="lazy" width="1920" height="1080"><figcaption>Operação</figcaption>
					</figure>
					<figure class="reveal">
						<img src="/portfolio/cinema/corredor.webp" alt="Tiago em um corredor de arquitetura contemporânea" loading="lazy" width="1080" height="1920"><figcaption>Perspectiva</figcaption>
					</figure>
				</div>
				<p class="gallery-note">
					Retratos editoriais criados com IA a partir de referências pessoais.
				</p>
			</section>
			<footer id="contato" class="contact section-pad">
				<div class="row-label reveal">
					<span>05 / CONTATO</span><span>TECNOLOGIA · CRIATIVIDADE · RIO DE JANEIRO</span>
				</div><div class="contact-inner reveal">
					<h2>Vamos<br><em>conversar.</em></h2><div><p>Sobre liderança técnica, operações de TI, produtos digitais ou uma boa história.</p><a class="pill primary" href="mailto:tiago.mds@live.com">Enviar e-mail</a><a class="text-link" href="https://www.linkedin.com/in/tiago-martins-041b48156/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
				</div><details class="contact-inline">
					<summary>Enviar mensagem pelo formulário</summary><ContactSection section-id="formulario-contato" />
				</details><div class="foot-bottom">
					<a href="#inicio" class="brand">TM<span class="dot">.</span></a><span>© Tiago Martins {{ currentYear }}</span><a href="https://github.com/tiagomdss" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#inicio" class="back-top">Voltar ao topo</a>
				</div>
			</footer>
		</main>
		<dialog id="project-dialog" class="project-dialog">
			<div class="dialog-top">
				<p id="dialog-label" class="eyebrow">
					PROJETO
				</p><button id="dialog-close" aria-label="Fechar detalhes">
					×
				</button>
			</div><h2 id="dialog-title" /><p id="dialog-copy" /><div id="dialog-tags" /><a id="dialog-link" class="pill primary" target="_blank" rel="noopener noreferrer">Visitar projeto</a>
		</dialog>
	</div>
</template>

<style src="~/assets/css/cinema.css"></style>
