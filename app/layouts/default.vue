<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
	<div class="min-h-dvh flex flex-col bg-canvas ambient-backdrop text-ink">
		<a
			href="#conteudo-principal"
			class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-ink focus:text-canvas focus:text-sm focus:font-medium"
		>
			Pular para o conteúdo principal
		</a>

		<NuxtLoadingIndicator color="var(--accent)" :height="2" />
		<TheNavbar />

		<main id="conteudo-principal" class="flex-1 pt-20">
			<slot />
		</main>

		<ContactSection />

		<footer class="border-t border-line bg-surface">
			<div class="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
				<div class="flex items-center gap-3">
					<img src="/logo-black.png" alt="Tiago Martins" class="h-7 w-auto dark:hidden" width="28" height="28">
					<img src="/logo-white.png" alt="Tiago Martins" class="h-7 w-auto hidden dark:block" width="28" height="28">
					<div>
						<p class="font-display text-sm font-semibold text-ink tracking-tight">
							Tiago Martins
						</p>
						<p class="text-xs text-ink-muted">
							Gerente de Operação da Tecnologia da Informação
						</p>
					</div>
				</div>

				<nav aria-label="Navegação do rodapé" class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary">
					<NuxtLink to="/" class="hover:text-ink transition-colors duration-150">
						Início
					</NuxtLink>
					<NuxtLink to="/sobre" class="hover:text-ink transition-colors duration-150">
						Sobre
					</NuxtLink>
					<NuxtLink to="/projetos" class="hover:text-ink transition-colors duration-150">
						Projetos
					</NuxtLink>
					<NuxtLink to="/certificados" class="hover:text-ink transition-colors duration-150">
						Certificados
					</NuxtLink>
				</nav>

				<p class="text-xs text-ink-muted font-mono tabular-nums">
					© {{ currentYear }} Tiago Martins
				</p>
			</div>
		</footer>
	</div>
</template>
