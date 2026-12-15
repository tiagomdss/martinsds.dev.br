import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
// eslint-disable-next-line test/no-import-node-test -- uses Node’s built-in runner; no extra test dependency.
import { test } from 'node:test'

const read = path => readFileSync(resolve(path), 'utf8')

test('a página principal usa a experiência cinematográfica e preserva as rotas existentes', () => {
	const page = read('app/pages/index.vue')
	assert.match(page, /definePageMeta\(\{\s*layout:\s*false/)
	assert.match(page, /class="cinema-home"/)
	assert.match(page, /to="\/projetos"/)
	assert.match(page, /to="\/certificados"/)
	assert.match(page, /<CinemaFooter\b/)
	assert.match(read('app/components/CinemaFooter.vue'), /<ContactSection section-id="formulario-contato"/)
	for (const route of ['sobre', 'projetos', 'certificados']) assert.ok(existsSync(`app/pages/${route}.vue`))
})

test('as seis novas fotos estão disponíveis localmente, sem retratos antigos na página inicial', () => {
	const page = read('app/pages/index.vue')
	const css = read('app/assets/css/cinema.css')
	const refs = Array.from((page + css).matchAll(/\/portfolio\/cinema\/([\w-]+\.webp)/g), m => m[1])
	assert.ok(refs.length >= 7)
	const expected = ['corredor.webp', 'criativo.webp', 'hero-mobile.webp', 'hero.webp', 'perfil.webp', 'retrato.webp', 'trabalho.webp']
	assert.deepEqual(readdirSync('public/portfolio/cinema').filter(x => x.endsWith('.webp')).sort(), expected)
	for (const f of refs) assert.ok(existsSync(`public/portfolio/cinema/${f}`), f)
	assert.doesNotMatch(page, /casual(?:-mobile)?\.webp/)
})

test('movimento respeita preferência do usuário e libera listeners ao navegar', () => {
	const css = read('app/assets/css/cinema.css')
	const motion = read('app/utils/mountCinemaMotion.js')
	assert.match(css, /prefers-reduced-motion:\s*reduce/)
	assert.match(css, /\.cinema-home\.js/)
	assert.match(motion, /AbortController/)
	assert.match(motion, /controller\.abort\(\)/)
	assert.match(motion, /cancelAnimationFrame/)
	assert.match(motion, /io\.disconnect\(\)/)
})
