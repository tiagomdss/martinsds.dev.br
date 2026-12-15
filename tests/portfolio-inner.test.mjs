import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
// eslint-disable-next-line test/no-import-node-test -- Node built-in runner.
import { test } from 'node:test'

const read = path => readFileSync(path, 'utf8')

test('a home e as páginas internas compartilham a navegação e o rodapé cinematográficos', () => {
	for (const file of ['app/pages/index.vue', 'app/layouts/default.vue']) {
		assert.match(read(file), /<CinemaNavigation\b/)
		assert.match(read(file), /<CinemaFooter\b/)
	}
	const header = read('app/components/CinemaNavigation.vue')
	for (const path of ['/projetos', '/certificados', '/sobre']) {
		assert.ok(header.includes(path), path)
	}
	assert.match(header, /aria-expanded/)
	assert.match(header, /aria-current/)
	const footer = read('app/components/CinemaFooter.vue')
	assert.match(footer, /<ContactSection section-id="formulario-contato"/)
})

test('as páginas internas usam a identidade cinematográfica com conteúdo visível sem JS', () => {
	const layout = read('app/layouts/default.vue')
	assert.match(layout, /cinema-home cinema-inner/)
	assert.match(layout, /mountInnerMotion/)
	assert.match(layout, /onUnmounted/)
	const styles = read('app/assets/css/cinema-inner.css')
	assert.match(styles, /prefers-reduced-motion/)
	const js = read('app/utils/mountInnerMotion.js')
	assert.match(js, /MutationObserver/)
	assert.match(js, /disconnect\(\)/)
})

test('Treinamento NTL usa a captura enviada na home, no catálogo e nos detalhes', () => {
	const image = 'treinamento-ntl.webp'
	assert.match(read('app/pages/index.vue'), /data-project="nuxt" aria-label="Ver detalhes de Treinamento NTL"/)
	assert.ok(read('app/pages/index.vue').includes(`/portfolio/cinema/projects/${image}`))
	assert.match(read('app/composables/useProjects.ts'), /title: 'Treinamento NTL'[\s\S]*?img: 'treinamento-ntl.webp'/)
	assert.match(read('app/pages/projetos.vue'), /'treinamento-ntl.webp': 'treinamento-ntl'/)
	assert.match(read('app/utils/mountCinemaMotion.js'), /nuxt: \{ title: 'Treinamento NTL'/)
	const bytes = readFileSync(`public/portfolio/cinema/projects/${image}`)
	assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
})

test('Wagner Calazans usa a mesma captura do redesign na home e no catálogo', () => {
	const image = 'cinema/projects/wagner-v2.webp'
	const home = read('app/pages/index.vue')
	const projects = read('app/composables/useProjects.ts')
	assert.ok(home.includes(`src="/portfolio/${image}"`))
	assert.ok(projects.includes(`img: '${image}'`))
	assert.doesNotMatch(read('app/pages/projetos.vue'), /'wagner\.png'/)
	const bytes = readFileSync(`public/portfolio/${image}`)
	assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
})
