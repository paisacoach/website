// Copies the legal documents (Terms, Privacy Policy, Refund Policy) from the Paisa Coach app repo, so the website
// always shows exactly what users agree to in the app. Run after editing docs/privacy/*.md in the app repo and
// running its `node scripts/legal-content.mjs`:
//
//   node scripts/sync-legal.mjs [path to the app's documents.generated.json]
//
// Default path: ../../paisacoach/paisacoach.mobile/src/features/legal/documents.generated.json (sibling folders).
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(process.argv[2] ?? join(root, '..', '..', 'paisacoach', 'paisacoach.mobile', 'src', 'features', 'legal', 'documents.generated.json'))
const docs = JSON.parse(readFileSync(source, 'utf8'))

for (const key of ['terms', 'privacy', 'refund']) {
  if (!docs[key]?.body) throw new Error(`Missing "${key}" in ${source}`)
}

writeFileSync(join(root, 'src', 'legal', 'documents.json'), JSON.stringify(docs, null, 2) + '\n')
console.log(Object.entries(docs).map(([k, v]) => `${k}: ${v.title} (v${v.version})${v.draft ? ' — DRAFT' : ''}`).join('\n'))
