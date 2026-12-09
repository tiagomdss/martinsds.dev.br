import { Resend } from 'resend'

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5
const rateLimitStore = new Map<string, number[]>()

const EMAIL_REGEX = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]{2,}$/

function escapeHtml(input: string): string {
	return input
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;')
}

function stripHeaderBreaks(input: string): string {
	return input.replace(/[\r\n]+/g, ' ').trim()
}

function checkRateLimit(ip: string): { allowed: boolean, retryAfterSeconds: number } {
	const now = Date.now()
	const cutoff = now - RATE_LIMIT_WINDOW_MS

	// Periodic cleanup to avoid unbounded memory growth
	if (rateLimitStore.size > 500) {
		for (const [key, timestamps] of rateLimitStore.entries()) {
			const active = timestamps.filter(ts => ts > cutoff)
			if (active.length === 0)
				rateLimitStore.delete(key)
			else rateLimitStore.set(key, active)
		}
	}

	const timestamps = (rateLimitStore.get(ip) || []).filter(ts => ts > cutoff)
	if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
		const oldest = timestamps[0] || now
		const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000))
		return { allowed: false, retryAfterSeconds }
	}

	timestamps.push(now)
	rateLimitStore.set(ip, timestamps)
	return { allowed: true, retryAfterSeconds: 0 }
}

export default defineEventHandler(async (event) => {
	const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
	const rate = checkRateLimit(ip)

	if (!rate.allowed) {
		setResponseHeader(event, 'Retry-After', String(rate.retryAfterSeconds))
		throw createError({
			statusCode: 429,
			message: 'Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.',
		})
	}

	const rawBody = await readBody(event)
	if (!rawBody || typeof rawBody !== 'object') {
		throw createError({
			statusCode: 400,
			message: 'Requisição inválida.',
		})
	}

	const { name, email, subject, message, website } = rawBody as Record<string, unknown>

	// Silent honeypot trap for automated spam bots
	if (typeof website === 'string' && website.trim().length > 0) {
		return { success: true }
	}

	if (
		typeof name !== 'string'
		|| typeof email !== 'string'
		|| typeof subject !== 'string'
		|| typeof message !== 'string'
	) {
		throw createError({
			statusCode: 400,
			message: 'Todos os campos devem ser preenchidos em formato de texto.',
		})
	}

	const cleanName = stripHeaderBreaks(name)
	const cleanEmail = stripHeaderBreaks(email).toLowerCase()
	const cleanSubject = stripHeaderBreaks(subject)
	const cleanMessage = message.trim()

	if (cleanName.length < 2 || cleanName.length > 100) {
		throw createError({
			statusCode: 400,
			message: 'Informe um nome entre 2 e 100 caracteres.',
		})
	}

	if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 254) {
		throw createError({
			statusCode: 400,
			message: 'Informe um endereço de e-mail válido.',
		})
	}

	if (cleanSubject.length < 3 || cleanSubject.length > 150) {
		throw createError({
			statusCode: 400,
			message: 'Informe um assunto entre 3 e 150 caracteres.',
		})
	}

	if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
		throw createError({
			statusCode: 400,
			message: 'A mensagem deve ter entre 10 e 4000 caracteres.',
		})
	}

	const config = useRuntimeConfig()
	if (!config.resendApiKey || !config.contactEmail) {
		console.error('[contact] Missing RESEND_API_KEY or CONTACT_EMAIL runtime config')
		throw createError({
			statusCode: 503,
			message: 'Serviço de envio temporariamente indisponível. Utilize o e-mail direto.',
		})
	}

	const safeName = escapeHtml(cleanName)
	const safeEmail = escapeHtml(cleanEmail)
	const safeSubject = escapeHtml(cleanSubject)
	const safeMessage = escapeHtml(cleanMessage)
	const initial = escapeHtml(cleanName.charAt(0).toUpperCase())
	const year = new Date().getFullYear()

	const resend = new Resend(config.resendApiKey)

	try {
		const data = await resend.emails.send({
			from: 'Portfolio Contact <onboarding@resend.dev>',
			to: [config.contactEmail],
			replyTo: cleanEmail,
			subject: `[Contato Site] ${cleanSubject}`,
			html: `
        <!DOCTYPE html>
        <html lang="pt-BR">
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f6f7f6; color: #141615; margin: 0; padding: 0; }
              .container { max-width: 600px; margin: 0 auto; padding: 36px 20px; }
              .card { background-color: #ffffff; border: 1px solid #e5e7e6; border-radius: 16px; padding: 36px; }
              .title { font-size: 20px; font-weight: 700; color: #141615; margin: 0 0 6px; letter-spacing: -0.02em; }
              .subtitle { color: #525855; font-size: 14px; margin: 0 0 28px; }
              .section { margin-bottom: 20px; }
              .label { color: #0f766e; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; display: block; }
              .box { background-color: #f6f7f6; border: 1px solid #e5e7e6; border-radius: 10px; padding: 14px 16px; }
              .sender { display: flex; align-items: center; gap: 12px; }
              .avatar { width: 34px; height: 34px; background-color: #e6f4f1; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #0f766e; font-weight: 700; font-size: 14px; }
              .sender-name { font-weight: 600; color: #141615; font-size: 14px; display: block; }
              .sender-email { color: #525855; font-size: 12px; }
              .message { color: #272b29; font-size: 14px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; }
              .footer { margin-top: 28px; padding-top: 20px; border-top: 1px solid #e5e7e6; color: #707773; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="card">
                <h1 class="title">Novo contato — martinsds.dev.br</h1>
                <p class="subtitle">Mensagem recebida pelo formulário do portfólio.</p>

                <div class="section">
                  <span class="label">Remetente</span>
                  <div class="box">
                    <div class="sender">
                      <span class="avatar">${initial}</span>
                      <div>
                        <span class="sender-name">${safeName}</span>
                        <span class="sender-email">${safeEmail}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="section">
                  <span class="label">Assunto</span>
                  <div class="box">
                    <div class="message" style="font-weight: 600;">${safeSubject}</div>
                  </div>
                </div>

                <div class="section">
                  <span class="label">Mensagem</span>
                  <div class="box">
                    <div class="message">${safeMessage}</div>
                  </div>
                </div>

                <div class="footer">
                  Enviado via martinsds.dev.br • © ${year} Tiago Martins
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
		})

		if (data.error) {
			console.error('[contact] Resend API error:', data.error)
			throw createError({
				statusCode: 502,
				message: 'Não foi possível enviar o e-mail no momento. Tente novamente em instantes.',
			})
		}

		return { success: true }
	}
	catch (error: any) {
		if (error?.statusCode)
			throw error
		console.error('[contact] Unexpected send error:', error)
		throw createError({
			statusCode: 500,
			message: 'Erro interno ao processar o envio. Tente novamente mais tarde.',
		})
	}
})
