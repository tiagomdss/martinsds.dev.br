<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
	<footer id="contato" class="contact section-pad">
		<div class="row-label reveal">
			<span>CONTATO / PRÓXIMO CAPÍTULO</span><span>TECNOLOGIA · CRIATIVIDADE · RIO DE JANEIRO</span>
		</div>
		<div class="contact-inner reveal">
			<h2>Vamos<br><em>conversar.</em></h2>
			<div>
				<p>Sobre liderança técnica, operações de TI, produtos digitais ou uma boa história.</p>
				<a class="pill primary" href="mailto:tiago.mds@live.com">Enviar e-mail</a>
				<a class="text-link" href="https://www.linkedin.com/in/tiago-martins-041b48156/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
			</div>
		</div>
		<details class="contact-inline">
			<summary>Enviar mensagem pelo formulário</summary>
			<ContactSection section-id="formulario-contato" />
		</details>
		<div class="foot-bottom">
			<NuxtLink to="/" class="brand" aria-label="Tiago Martins, início">
				TM<span class="dot">.</span>
			</NuxtLink>
			<nav class="footer-links" aria-label="Navegação do rodapé">
				<NuxtLink to="/">
					Início
				</NuxtLink>
				<NuxtLink to="/projetos">
					Projetos
				</NuxtLink>
				<NuxtLink to="/certificados">
					Certificados
				</NuxtLink>
				<NuxtLink to="/sobre">
					Sobre
				</NuxtLink>
			</nav>
			<span>© Tiago Martins {{ currentYear }}</span>
			<a href="https://github.com/tiagomdss" target="_blank" rel="noopener noreferrer">GitHub</a>
			<a href="#inicio" class="back-top">Voltar ao topo ↑</a>
		</div>
	</footer>
</template>
