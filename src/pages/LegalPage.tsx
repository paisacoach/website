import type { ReactNode } from 'react'
import documents from '../legal/documents.json'
import { PageShell } from '../site/Shell'

export type LegalKey = 'privacy' | 'terms' | 'refund'

type Doc = { title: string; version: string; draft: boolean; body: string }

/** "**bold**", "[text](https://…)" and "<placeholder>" inside a line → React elements (no raw HTML). */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:[^)\s]+\)|<[^>\n]+>)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{inline(part.slice(2, -2))}</strong>
    const link = /^\[([^\]]+)\]\((https?:[^)\s]+)\)$/.exec(part)
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>
    if (/^<[^>\n]+>$/.test(part)) return <mark key={i} className="pending">{part.slice(1, -1)}</mark>
    return part
  })
}

type ListItem = { text: string; children: ListItem[] }

function List({ items }: { items: ListItem[] }) {
  return <ul>{items.map((item, i) => <li key={i}>{inline(item.text)}{item.children.length > 0 && <List items={item.children} />}</li>)}</ul>
}

/** The documents use simple Markdown: headings, "- " lists (two spaces = nested), tables, paragraphs. */
function render(body: string): ReactNode[] {
  const out: ReactNode[] = []
  const lines = body.split('\n')
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    if (heading) {
      out.push(heading[1].length <= 2 ? <h2 key={i}>{inline(heading[2])}</h2> : <h3 key={i}>{inline(heading[2])}</h3>)
      i++
      continue
    }
    if (/^\s*-\s+/.test(line)) {
      const root: ListItem[] = []
      const stack: { depth: number; items: ListItem[] }[] = [{ depth: 0, items: root }]
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        const depth = Math.floor((lines[i].match(/^\s*/)?.[0].length ?? 0) / 2)
        const item = { text: lines[i].replace(/^\s*-\s+/, ''), children: [] }
        while (stack.length > 1 && stack[stack.length - 1].depth > depth) stack.pop()
        const top = stack[stack.length - 1]
        if (depth > top.depth && top.items.length > 0) {
          const parent = top.items[top.items.length - 1]
          parent.children.push(item)
          stack.push({ depth, items: parent.children })
        } else {
          top.items.push(item)
        }
        i++
      }
      out.push(<List key={`l${i}`} items={root} />)
      continue
    }
    if (line.trim().startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())
        if (!cells.every(c => /^:?-{2,}:?$/.test(c))) rows.push(cells)
        i++
      }
      const [head, ...rest] = rows
      out.push(<div className="table-wrap" key={`t${i}`}><table><thead><tr>{head.map((c, k) => <th key={k}>{inline(c)}</th>)}</tr></thead><tbody>{rest.map((r, k) => <tr key={k}>{r.map((c, m) => <td key={m}>{inline(c)}</td>)}</tr>)}</tbody></table></div>)
      continue
    }
    const paragraph: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*-\s|\s*\|)/.test(lines[i])) { paragraph.push(lines[i].trim()); i++ }
    out.push(<p key={`p${i}`}>{inline(paragraph.join(' '))}</p>)
  }
  return out
}

export function LegalPage({ doc }: { doc: LegalKey }) {
  const d = (documents as Record<string, Doc>)[doc]
  return <PageShell>
    <article className="legal">
      <p className="eyebrow">LEGAL</p>
      <h1>{d.title}</h1>
      <p className="legal-meta">Version {d.version} · the same text you agree to in the Paisa Coach app</p>
      {d.draft && <div className="draft-note" role="note"><strong>Draft.</strong> Some details (highlighted) are still being finalised before launch.</div>}
      {render(d.body)}
    </article>
  </PageShell>
}
