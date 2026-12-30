import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export const root = resolve(import.meta.dirname, '..')
export const dist = join(root, 'dist')

/** Every file under a folder, as full paths. */
export function filesIn(folder) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name))
}

/** The list of pages, read from the built site. */
export async function pages(folder = root) {
  return import(pathToFileURL(join(folder, '.server/server.js')).href)
}

export const htmlFile = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

export function readPage(path, folder = dist) {
  return readFileSync(join(folder, htmlFile(path)), 'utf8')
}

/** Turns HTML into the text a person would read. */
export function text(html) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\/?(em|span|a|strong)\b[^>]*>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Words in the content files use *stars* for italics and [label](address) for links. */
export const plain = (words) => words.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('*', '')

/** Copies the site somewhere temporary, changes it, builds it, and says where it is. */
export function buildCopy(change, env = {}) {
  const folder = mkdtempSync(join(tmpdir(), 'seyn-site-'))
  for (const item of ['index.html', 'package.json', 'vite.config.js', 'vercel.json', 'src', 'public', 'tools']) {
    cpSync(join(root, item), join(folder, item), { recursive: true })
  }
  symlinkSync(join(root, 'node_modules'), join(folder, 'node_modules'))
  change((file, edit) => {
    const at = join(folder, file)
    const before = readFileSync(at, 'utf8')
    const after = edit(before)
    if (after === before) throw new Error(`The test changed nothing in ${file}`)
    writeFileSync(at, after)
  })
  const build = spawnSync('npm', ['run', 'build'], { cwd: folder, encoding: 'utf8', env: { ...process.env, ...env } })
  const output = build.stdout + build.stderr // warnings are printed on the second
  if (build.status !== 0) throw new Error(output)
  return { folder, dist: join(folder, 'dist'), output, remove: () => rmSync(folder, { recursive: true, force: true }) }
}
