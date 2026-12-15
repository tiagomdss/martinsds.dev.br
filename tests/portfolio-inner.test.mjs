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
