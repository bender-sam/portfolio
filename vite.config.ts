import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages only serves files that exist, so /music needs its own HTML file.
function musicPage(): Plugin {
  return {
    name: 'music-page',
    apply: 'build',
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8')
        .replace(/<title>.*?<\/title>/, '<title>Samuel Bender | Professional Violist</title>')
        .replace(
          /(<meta name="description" content=").*?(")/,
          '$1Recording credits of Samuel Bender, a professional violist on film, television, and video game soundtracks.$2',
        )
        .replace(
          '<link rel="canonical" href="https://samuelbender.com/" />',
          '<link rel="canonical" href="https://samuelbender.com/music/" />',
        )
      mkdirSync('dist/music', { recursive: true })
      writeFileSync('dist/music/index.html', html)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), musicPage()],
  base: '/',
})
