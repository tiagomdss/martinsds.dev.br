// Run from the repository root: node scripts/render-favicons.mjs
import { Buffer } from 'node:buffer'
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

const svg = readFileSync('public/favicon-tm.svg', 'utf8')
function png(width, background) {
	return new Resvg(svg, { fitTo: { mode: 'width', value: width }, background }).render().asPng()
}

// ICO: 6-byte header, 16-byte directory entry per size, then the PNG payloads.
const sizes = [16, 32, 48]
const directory = Buffer.alloc(6 + sizes.length * 16)
directory.writeUInt16LE(1, 2)
directory.writeUInt16LE(sizes.length, 4)
let offset = directory.length
const images = sizes.map((size, index) => {
	const bytes = png(size)
	const entry = 6 + index * 16
	directory[entry] = size
	directory[entry + 1] = size
	directory.writeUInt16LE(1, entry + 4)
	directory.writeUInt16LE(32, entry + 6)
	directory.writeUInt32LE(bytes.length, entry + 8)
	directory.writeUInt32LE(offset, entry + 12)
	offset += bytes.length
	return bytes
})
writeFileSync('public/favicon.ico', Buffer.concat([directory, ...images]))
writeFileSync('public/apple-touch-icon.png', png(180, '#121514'))
