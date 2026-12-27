import { readFileSync } from 'node:fs'

const readme = readFileSync('README.md', 'utf8')
const page = readFileSync('src/app/page.tsx', 'utf8')
const sports = readFileSync('src/lib/sports.ts', 'utf8')

const sections = [...page.matchAll(/<(Hero|Player|Modalidades|Owner|FAQ|CTA)Section\b/g)].length
const modalities = [...sports.matchAll(/{ id: '[A-Z_]+'[^\n]+icon: '[^']+'/g)].length
const announcedSections = Number(readme.match(/São \*\*(\d+) seções\*\*/)?.[1])
const announcedModalities = Number(readme.match(/\*\*(\d+) modalidades\*\*/)?.[1])

const problems = []
if (announcedSections !== sections) problems.push(`seções: README ${announcedSections} ≠ código ${sections}`)
if (announcedModalities !== modalities) problems.push(`modalidades: README ${announcedModalities} ≠ fallback ${modalities}`)

if (problems.length) {
  console.error(`\n✗ Números do README desatualizados:\n  ${problems.join('\n  ')}\n`)
  process.exit(1)
}

console.warn(`\n✓ README confere: ${sections} seções · ${modalities} modalidades\n`)
