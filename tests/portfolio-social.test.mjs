import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import process from 'node:process'
// eslint-disable-next-line test/no-import-node-test -- Node built-in runner.
import { test } from 'node:test'

const cardPath = '/portfolio/cinema/social-card-v2.jpg'
const cardUrl = `https://martinsds.dev.br${cardPath}`
const icons = ['/favicon-tm.svg?v=2', '/favicon.ico?v=2', '/apple-touch-icon.png?v=2']

test('a prévia social aponta para um JPEG público e os ícones têm versão própria', () => {
	const config = readFileSync('nuxt.config.ts', 'utf8')
	assert.ok(config.includes(cardUrl))
	for (const icon of icons)
		assert.ok(config.includes(icon), icon)
	assert.ok(!config.includes('/logo-icon.png'))
	const jpg = readFileSync(`public${cardPath}`)
	assert.equal(jpg.readUInt16BE(0), 0xFFD8)
	const frame = jpg.indexOf('ffc0', 0, 'hex')
	assert.ok(frame > 0)
	assert.equal(jpg.readUInt16BE(frame + 5), 630)
	assert.equal(jpg.readUInt16BE(frame + 7), 1200)
})

test('o ICO contém as três resoluções e o ícone da Apple mede 180 × 180', () => {
	const ico = readFileSync('public/favicon.ico')
	assert.equal(ico.readUInt16LE(2), 1)
	assert.equal(ico.readUInt16LE(4), 3)
	for (const [index, size] of [16, 32, 48].entries()) {
		const entry = 6 + index * 16
		assert.equal(ico[entry], size)
		assert.equal(ico[entry + 1], size)
		const offset = ico.readUInt32LE(entry + 12)
		assert.equal(ico.readUInt32BE(offset + 16), size)
		assert.equal(ico.readUInt32BE(offset + 20), size)
	}
	const apple = readFileSync('public/apple-touch-icon.png')
	assert.equal(apple.readUInt32BE(16), 180)
	assert.equal(apple.readUInt32BE(20), 180)
})

// PORTFOLIO_URL=http://localhost:3000 node --test tests/portfolio-social.test.mjs
if (process.env.PORTFOLIO_URL) {
	test('cada rota expõe uma única imagem e conteúdo próprio no HTML sem JavaScript', async () => {
		const titles = new Set()
		const descriptions = new Set()
		for (const path of ['/', '/projetos', '/sobre', '/certificados']) {
			const response = await fetch(new URL(path, process.env.PORTFOLIO_URL), { headers: { 'User-Agent': 'WhatsApp/2.0' } })
			assert.equal(response.status, 200)
			const head = (await response.text()).split('</head>')[0]
			const tags = head.match(/<meta\s[^>]*>/gi) || []
			function value(key) {
				const matches = tags.filter(tag => tag.includes(`="${key}"`))
				assert.equal(matches.length, 1, `${path}: ${key}`)
				const content = matches[0].match(/content="([^"]+)"/)?.[1]
				assert.ok(content, key)
				return content
			}
			for (const icon of icons)
				assert.ok(head.includes(icon), `${path}: ${icon}`)
			assert.equal(value('og:image'), cardUrl)
			assert.equal(value('og:image:width'), '1200')
			assert.equal(value('og:image:height'), '630')
			assert.equal(value('og:image:type'), 'image/jpeg')
			assert.equal(value('og:locale'), 'pt_BR')
			assert.equal(value('twitter:image'), cardUrl)
			assert.equal(value('twitter:image:alt'), value('og:image:alt'))
			assert.equal(value('twitter:card'), 'summary_large_image')
			titles.add(value('og:title'))
			descriptions.add(value('og:description'))
		}
		assert.equal(titles.size, 4)
		assert.equal(descriptions.size, 4)
	})
}
