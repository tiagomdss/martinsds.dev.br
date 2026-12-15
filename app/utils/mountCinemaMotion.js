/**
 * The cinematic home owns its DOM listeners, observers and one scheduled frame.
 * @param {HTMLElement} container
 */
export function mountCinemaMotion(container) {
	const controller = new AbortController()
	const { signal } = controller
	const nav = container.querySelector('.nav')
	const hero = container.querySelector('.hero-scene')
	const creative = container.querySelector('.creative-scene')
	const progress = container.querySelector('.reading-progress span')
	const reduced = matchMedia('(prefers-reduced-motion: reduce)')
	const hover = matchMedia('(hover:hover) and (pointer:fine)')
	const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n))
	const ease = p => p * p * (3 - 2 * p)
	const set = (el, key, value) => el.style.setProperty(key, String(value))
	const parallax = [...container.querySelectorAll('.intro-photo,.portrait')]
	let raf = 0
	let lastX = 75
	let lastY = 36

	container.classList.add('js')

	function stageProgress(el) {
		const r = el.getBoundingClientRect()
		const pin = el.firstElementChild
		return clamp(-r.top / Math.max(1, r.height - pin.offsetHeight))
	}

	function frame() {
		raf = 0
		const y = window.scrollY
		nav.classList.toggle('scrolled', y > 45)
		progress.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`
		if (reduced.matches) {
			for (const [el, keys] of [[hero, ['--hs', '--hy', '--ho', '--mx', '--my']], [creative, ['--cs', '--cx', '--cr', '--co', '--ca', '--cy']]]) {
				for (const k of keys)
					el.style.removeProperty(k)
			}
			for (const el of parallax)
				el.style.removeProperty('--ps')
			return
		}

		const h = ease(stageProgress(hero))
		set(hero, '--hs', 1 + 0.16 * h)
		set(hero, '--hy', `${-h * 55}px`)
		set(hero, '--ho', 1 - 0.38 * h)
		set(hero, '--mx', `${lastX}%`)
		set(hero, '--my', `${lastY}%`)

		const p = ease(stageProgress(creative))
		set(creative, '--cs', 1.03 + p * 0.17)
		set(creative, '--cx', `${p * -42}px`)
		set(creative, '--cr', `${-40 + p * 150}deg`)
		set(creative, '--co', 0.85 + p * 0.24)
		set(creative, '--ca', 0.32 + p * 0.33)
		set(creative, '--cy', `${p * -28}px`)

		for (const el of parallax) {
			const r = el.getBoundingClientRect()
			if (r.bottom > 0 && r.top < innerHeight) {
				const ratio = clamp((innerHeight - r.top) / (innerHeight + r.height))
				set(el, '--ps', 1.02 + ratio * 0.07)
			}
		}
	}

	function queue() {
		if (!raf)
			raf = requestAnimationFrame(frame)
	}

	window.addEventListener('scroll', queue, { passive: true, signal })
	window.addEventListener('resize', queue, { passive: true, signal })
	reduced.addEventListener('change', queue, { signal })
	hero.addEventListener('pointermove', (e) => {
		if (!hover.matches || reduced.matches)
			return
		lastX = e.clientX / innerWidth * 100
		lastY = e.clientY / innerHeight * 100
		queue()
	}, { passive: true, signal })

	const io = new IntersectionObserver((entries) => {
		for (const e of entries) {
			if (e.isIntersecting) {
				e.target.classList.add('visible')
				io.unobserve(e.target)
			}
		}
	}, { threshold: 0.11, rootMargin: '0px 0px 40px 0px' })

	for (const el of container.querySelectorAll('.reveal'))
		io.observe(el)

	const sectionObserver = new IntersectionObserver((entries) => {
		for (const e of entries) {
			if (e.isIntersecting) {
				for (const a of container.querySelectorAll('.nav nav a'))
					a.classList.toggle('active', a.hash === `#${e.target.id}`)
			}
		}
	}, { rootMargin: '-25% 0px -55% 0px' })

	for (const section of container.querySelectorAll('#projetos,#sobre,#criativo,#contato'))
		sectionObserver.observe(section)

	const toggle = container.querySelector('.menu-toggle')
	const menu = container.querySelector('#nav-links')
	function closeMenu() {
		toggle.setAttribute('aria-expanded', 'false')
		toggle.setAttribute('aria-label', 'Abrir menu')
		menu.classList.remove('open')
	}
	toggle.addEventListener('click', () => {
		if (toggle.getAttribute('aria-expanded') === 'true') {
			closeMenu()
		}
		else {
			toggle.setAttribute('aria-expanded', 'true')
			toggle.setAttribute('aria-label', 'Fechar menu')
			menu.classList.add('open')
		}
	}, { signal })
	for (const link of menu.querySelectorAll('a'))
		link.addEventListener('click', closeMenu, { signal })
	container.addEventListener('keydown', (e) => {
		if (e.key === 'Escape')
			closeMenu()
	}, { signal })

	const cards = [...container.querySelectorAll('.project')]
	const filters = [...container.querySelectorAll('[data-filter]')]
	const count = container.querySelector('#work-count')
	for (const f of filters) {
		f.addEventListener('click', () => {
			const type = f.dataset.filter
			let n = 0
			for (const button of filters)
				button.setAttribute('aria-pressed', String(button === f))
			for (const card of cards) {
				const yes = type === 'all' || card.dataset.category === type
				card.hidden = !yes
				if (yes) {
					n++
					card.classList.add('visible')
				}
			}
			count.textContent = n + (n === 1 ? ' PROJETO' : ' PROJETOS')
			queue()
		}, { signal })
	}
	const data = {
		escola: { title: 'Escola do CBPF', label: 'SISTEMA INSTITUCIONAL · 2025', copy: 'Portal de inscrições e gestão de eventos da Escola do Centro Brasileiro de Pesquisas Físicas. O fluxo combina escolha de cursos por horário, regras de seleção e confirmação de participação.', tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind', 'Nginx'], url: 'https://escola.cbpf.br/' },
		hub: { title: 'Hub NTL', label: 'SISTEMAS DE INFORMAÇÃO · 2026', copy: 'Ambiente de trabalho que reúne Correio, Calendário e outras ferramentas. O projeto inclui melhorias no espaço de escrita, navegação de pastas, gestão de assinaturas HTML e atalhos de aplicativos. A interface ilustrada é conceitual, sem dados reais.', tags: ['Nuxt', 'Vue', 'TypeScript', 'MySQL'], url: null },
		rubin: { title: 'Rubin Transients', label: 'VISUALIZAÇÃO DE DADOS · 2025', copy: 'Dashboard para visualização de dados astronômicos em tempo real do observatório Vera C. Rubin.', tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind', 'Nginx'], url: 'https://cbpf.br/rubin_transients2025/' },
		nuxt: { title: 'Treinamento Nuxt 4', label: 'PRODUTO & WEB · 2025', copy: 'Plataforma de ensino do framework Nuxt 4 com documentação interativa e exemplos práticos, integrando o trabalho de APF ao mesmo projeto.', tags: ['Nuxt 4', 'Vue.js', 'TypeScript', 'Tailwind'], url: 'https://treinamento-nuxt4.vercel.app/' },
		eafexp: { title: 'EAFExp 2025', label: 'INSTITUCIONAL · 2025', copy: 'Sistema atualizado para o evento científico anual, com recursos de submissão e networking entre os participantes.', tags: ['Vue.js', 'TypeScript', 'Node.js', 'Tailwind'], url: 'https://eafexp.cbpf.br/2025/' },
		wagner: { title: 'Wagner Calazans', label: 'PRODUTO & WEB · 2025', copy: 'Portfólio interativo de um administrador de sistemas Linux sênior.', tags: ['Portfólio', 'Linux', 'Web'], url: 'https://www.wagnercalazans.com/' },
		convite: { title: 'Convite 75 anos', label: 'INSTITUCIONAL · 2024', copy: 'Landing page comemorativa do aniversário de 75 anos do CBPF, com animações interativas.', tags: ['Vue.js', 'TypeScript', 'Tailwind', 'Nginx'], url: 'https://cbpf.br/convite75/' },
	}
	const dialog = container.querySelector('#project-dialog')
	const label = container.querySelector('#dialog-label')
	const title = container.querySelector('#dialog-title')
	const copy = container.querySelector('#dialog-copy')
	const tags = container.querySelector('#dialog-tags')
	const site = container.querySelector('#dialog-link')
	let prior = null
	dialog.setAttribute('aria-labelledby', 'dialog-title')

	for (const b of container.querySelectorAll('[data-project]')) {
		b.addEventListener('click', () => {
			const d = data[b.dataset.project]
			if (!d)
				return
			prior = b
			label.textContent = d.label
			title.textContent = d.title
			copy.textContent = d.copy
			tags.replaceChildren(...d.tags.map((t) => {
				const s = document.createElement('span')
				s.textContent = t
				return s
			}))
			site.hidden = !d.url
			if (d.url)
				site.href = d.url
			else
				site.removeAttribute('href')
			dialog.showModal()
		}, { signal })
	}
	container.querySelector('#dialog-close').addEventListener('click', () => dialog.close(), { signal })
	dialog.addEventListener('click', (e) => {
		if (e.target !== dialog)
			return
		const r = dialog.getBoundingClientRect()
		if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
			dialog.close()
	}, { signal })
	dialog.addEventListener('close', () => prior?.focus(), { signal })
	frame()

	return () => {
		controller.abort()
		io.disconnect()
		sectionObserver.disconnect()
		if (raf)
			cancelAnimationFrame(raf)
		container.classList.remove('js')
		if (dialog.open)
			dialog.close()
	}
}
