<script setup lang="ts">
import { reactive, ref } from '#imports'

withDefaults(defineProps<{ sectionId?: string }>(), { sectionId: 'contato' })

const formData = reactive({
	name: '',
	email: '',
	subject: '',
	message: '',
	website: '', // Honeypot anti-spam field
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const isError = ref(false)
const errorMessage = ref('')

const contactChannels = [
	{
		icon: 'heroicons:phone-20-solid',
		label: 'Telefone / WhatsApp',
		value: '(21) 97378-1313',
		hint: 'Horário comercial',
		href: 'https://wa.me/5521973781313',
		external: true,
	},
	{
		icon: 'heroicons:envelope-20-solid',
		label: 'E-mail',
		value: 'tiago.mds@live.com',
		hint: 'Resposta em até 24h úteis',
		href: 'mailto:tiago.mds@live.com',
		external: false,
	},
	{
		icon: 'heroicons:map-pin-20-solid',
		label: 'Localização',
		value: 'Rio de Janeiro, Brasil',
		hint: 'Atendimento remoto e presencial',
		href: null,
		external: false,
	},
]

async function handleSubmit() {
	isSubmitting.value = true
	isError.value = false
	errorMessage.value = ''

	try {
		await $fetch('/api/contact', {
			method: 'POST',
			body: {
				name: formData.name.trim(),
				email: formData.email.trim(),
				subject: formData.subject.trim(),
				message: formData.message.trim(),
				website: formData.website,
			},
		})

		isSubmitted.value = true
		formData.name = ''
		formData.email = ''
		formData.subject = ''
		formData.message = ''
		formData.website = ''
	}
	catch (err: any) {
		isError.value = true
		errorMessage.value = err?.data?.message
			|| 'Não foi possível enviar sua mensagem agora. Tente novamente em instantes ou use o e-mail direto.'
	}
	finally {
		isSubmitting.value = false
	}
}

function resetForm() {
	isSubmitted.value = false
	isError.value = false
	errorMessage.value = ''
}
</script>

<template>
	<section :id="sectionId" class="border-t border-line bg-surface-subtle/50 py-24 lg:py-28">
		<div class="max-w-6xl mx-auto px-6 lg:px-8">
			<div class="max-w-2xl mb-14">
				<h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4">
					Vamos conversar sobre seu próximo projeto
				</h2>
				<p class="text-base sm:text-lg text-ink-secondary leading-relaxed">
					Disponível para liderança técnica, consultoria em operações de TI e desenvolvimento de aplicações web sob medida.
				</p>
			</div>

			<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
				<div class="lg:col-span-5 space-y-4">
					<div class="rounded-md border border-line glass-surface divide-y divide-line overflow-hidden">
						<component
							:is="channel.href ? 'a' : 'div'"
							v-for="channel in contactChannels"
							:key="channel.label"
							:href="channel.href || undefined"
							:target="channel.external ? '_blank' : undefined"
							:rel="channel.external ? 'noopener noreferrer' : undefined"
							class="flex items-start gap-4 p-5 transition-colors duration-150"
							:class="channel.href ? 'hover:bg-surface-subtle/70 group' : ''"
						>
							<div class="w-10 h-10 rounded-md bg-surface-subtle border border-line flex items-center justify-center shrink-0 text-accent">
								<Icon :name="channel.icon" class="w-5 h-5" />
							</div>
							<div class="flex-1 min-w-0">
								<p class="text-xs font-mono uppercase tracking-wider text-ink-muted mb-0.5">
									{{ channel.label }}
								</p>
								<p class="text-sm font-semibold text-ink truncate">
									{{ channel.value }}
								</p>
								<p class="text-xs text-ink-muted mt-0.5">
									{{ channel.hint }}
								</p>
							</div>
							<Icon
								v-if="channel.href"
								name="heroicons:arrow-up-right-20-solid"
								class="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors duration-150 shrink-0 mt-1"
							/>
						</component>
					</div>

					<div class="rounded-md border border-line glass-surface p-5">
						<div class="flex items-center gap-2.5 mb-4">
							<Icon name="heroicons:clock-20-solid" class="w-4 h-4 text-accent" />
							<h3 class="font-display text-sm font-semibold text-ink">
								Horário de atendimento
							</h3>
						</div>
						<dl class="space-y-2 text-sm tabular-nums">
							<div class="flex items-center justify-between">
								<dt class="text-ink-secondary">
									Segunda a Sexta
								</dt>
								<dd class="font-mono text-xs font-medium text-ink">
									09:00 – 18:00
								</dd>
							</div>
							<div class="flex items-center justify-between">
								<dt class="text-ink-secondary">
									Sábado
								</dt>
								<dd class="font-mono text-xs font-medium text-ink">
									10:00 – 14:00
								</dd>
							</div>
							<div class="flex items-center justify-between">
								<dt class="text-ink-secondary">
									Domingo
								</dt>
								<dd class="font-mono text-xs font-medium text-ink-muted">
									Fechado
								</dd>
							</div>
						</dl>
					</div>
				</div>

				<div class="lg:col-span-7">
					<div class="rounded-md border border-line glass-surface p-6 sm:p-8">
						<h3 class="font-display text-xl font-semibold tracking-tight text-ink mb-6">
							Envie uma mensagem
						</h3>

						<div v-if="isSubmitted" class="py-10 text-center" role="status" aria-live="polite">
							<div class="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto mb-4">
								<Icon name="heroicons:check-20-solid" class="w-6 h-6" />
							</div>
							<h4 class="font-display text-xl font-semibold text-ink mb-2">
								Mensagem enviada
							</h4>
							<p class="text-sm text-ink-secondary max-w-sm mx-auto mb-6">
								Obrigado pelo contato. Responderei no seu e-mail assim que possível.
							</p>
							<button
								type="button"
								class="px-4 py-2 rounded border border-line text-sm font-medium text-ink hover:border-line-strong btn-press"
								@click="resetForm"
							>
								Enviar outra mensagem
							</button>
						</div>

						<form v-else class="space-y-5" @submit.prevent="handleSubmit">
							<!-- Honeypot field for bots -->
							<div class="hidden" aria-hidden="true">
								<label for="contact-website">Website</label>
								<input
									id="contact-website"
									v-model="formData.website"
									type="text"
									name="website"
									tabindex="-1"
									autocomplete="off"
								>
							</div>

							<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label for="contact-name" class="block text-sm font-medium text-ink mb-1.5">
										Nome
									</label>
									<input
										id="contact-name"
										v-model="formData.name"
										type="text"
										autocomplete="name"
										minlength="2"
										maxlength="100"
										placeholder="Seu nome completo"
										required
										class="w-full px-3.5 py-2.5 rounded bg-canvas border border-line text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors duration-150"
									>
								</div>

								<div>
									<label for="contact-email" class="block text-sm font-medium text-ink mb-1.5">
										E-mail
									</label>
									<input
										id="contact-email"
										v-model="formData.email"
										type="email"
										autocomplete="email"
										maxlength="254"
										placeholder="voce@empresa.com"
										required
										class="w-full px-3.5 py-2.5 rounded bg-canvas border border-line text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors duration-150"
									>
								</div>
							</div>

							<div>
								<label for="contact-subject" class="block text-sm font-medium text-ink mb-1.5">
									Assunto
								</label>
								<input
									id="contact-subject"
									v-model="formData.subject"
									type="text"
									minlength="3"
									maxlength="150"
									placeholder="Consultoria, projeto web ou oportunidade"
									required
									class="w-full px-3.5 py-2.5 rounded bg-canvas border border-line text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors duration-150"
								>
							</div>

							<div>
								<div class="flex items-center justify-between mb-1.5">
									<label for="contact-message" class="block text-sm font-medium text-ink">
										Mensagem
									</label>
									<span class="text-xs font-mono text-ink-muted tabular-nums">
										{{ formData.message.length }}/4000
									</span>
								</div>
								<textarea
									id="contact-message"
									v-model="formData.message"
									rows="5"
									minlength="10"
									maxlength="4000"
									placeholder="Conte um pouco sobre o contexto, prazo e objetivo do projeto..."
									required
									class="w-full px-3.5 py-2.5 rounded bg-canvas border border-line text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors duration-150 resize-y"
								/>
							</div>

							<div
								v-if="isError"
								role="alert"
								aria-live="polite"
								class="p-3.5 rounded border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-sm"
							>
								{{ errorMessage }}
							</div>

							<button
								type="submit"
								:disabled="isSubmitting"
								class="w-full sm:w-auto px-6 py-3 rounded bg-ink text-canvas font-medium text-sm hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 btn-press"
							>
								<Icon
									v-if="isSubmitting"
									name="heroicons:arrow-path-20-solid"
									class="w-4 h-4 animate-spin"
								/>
								<Icon
									v-else
									name="heroicons:paper-airplane-20-solid"
									class="w-4 h-4"
								/>
								<span>{{ isSubmitting ? 'Enviando...' : 'Enviar mensagem' }}</span>
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
