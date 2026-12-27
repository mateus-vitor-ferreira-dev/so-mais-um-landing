import { readFileSync } from 'node:fs'

const api = (() => {
  const index = process.argv.indexOf('--api')
  return index > -1 ? process.argv[index + 1] : 'https://api.so-mais-um.com'
})()

async function catalog() {
  try {
    const response = await fetch(`${api}/sports`, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return (await response.json()).data
  } catch (error) {
    console.error(`\n✗ Não consegui falar com ${api}/sports: ${error.message}\n`)
    process.exit(2)
  }
}

const sports = await catalog()
const sportsSource = readFileSync('src/lib/sports.ts', 'utf8')
const iconsSource = readFileSync('src/components/landing/IconeModalidade.tsx', 'utf8')
const layoutSource = readFileSync('src/app/layout.tsx', 'utf8')

const fallback = [...sportsSource.matchAll(/{ id: '([^']+)', label: '([^']+)', icon: '([^']+)', iconFallback: (?:'([^']*)'|null)/g)]
  .map((match) => ({ id: match[1], label: match[2], icon: match[3], iconFallback: match[4] ?? null }))
const iconBlock = iconsSource.slice(iconsSource.indexOf('const DESENHOS'), iconsSource.indexOf('const GENERICO'))
const iconKeys = new Set([...iconBlock.matchAll(/^  (?:'([^']+)'|([a-z][a-z-]*)): /gm)].map((match) => match[1] ?? match[2]))
const problems = []

if (fallback.length !== sports.length) problems.push(`fallback tem ${fallback.length} itens e a API serve ${sports.length}`)
for (const expected of sports) {
  const current = fallback.find((item) => item.id === expected.id)
  if (!current) {
    problems.push(`falta ${expected.id} no fallback`)
    continue
  }
  for (const field of ['label', 'icon', 'iconFallback']) {
    if (current[field] !== expected[field]) problems.push(`${expected.id}.${field}: landing ${current[field]} ≠ API ${expected[field]}`)
  }
  if (!iconKeys.has(expected.icon)) problems.push(`não há desenho para o ícone ${expected.icon}`)
}
for (const icon of iconKeys) {
  if (!sports.some((sport) => sport.icon === icon)) problems.push(`há desenho sem modalidade na API: ${icon}`)
}

for (const match of layoutSource.matchAll(/(\d+) modalidades/gi)) {
  if (Number(match[1]) !== sports.length) problems.push(`metadata diz ${match[1]} modalidades e a API serve ${sports.length}`)
}

// O que a página diz que ainda não existe precisa continuar com a issue aberta.
// O repositório da API é privado: sem GITHUB_TOKEN, avisa que não conferiu.
const faqSource = readFileSync('src/components/landing/FAQSection.tsx', 'utf8')
const issues = [...faqSource.matchAll(/roadmap: ([\w.-]+)#(\d+)/g)]
if (!issues.length) problems.push('FAQSection: o "Ainda não temos" não declara a issue (roadmap: repo#numero)')
if (!process.env.GITHUB_TOKEN) {
  console.warn('\n⚠️  Não conferido: issues do roadmap. Rode com GITHUB_TOKEN=$(gh auth token)')
} else {
  for (const [, repo, number] of issues) {
    const url = `https://api.github.com/repos/mateus-vitor-ferreira-dev/${repo}/issues/${number}`
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
      signal: AbortSignal.timeout(20_000),
    }).catch((error) => ({ ok: false, status: error.message }))
    if (!response.ok) {
      console.error(`\n✗ ${url} respondeu ${response.status}\n`)
      process.exit(2)
    }
    if ((await response.json()).state === 'closed') problems.push(`${repo}#${number} está fechada e a página ainda diz que não temos`)
  }
}

if (problems.length) {
  console.error(`\n✗ A landing diverge do catálogo em ${problems.length} ponto(s):\n  ${problems.join('\n  ')}\n`)
  process.exit(1)
}

console.warn(`\n✓ Contrato confere: ${sports.length} modalidades, fallbacks e ícones de traço\n`)
