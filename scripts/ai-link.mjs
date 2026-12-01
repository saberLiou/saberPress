// Link each skill in .ai/skills/ into every agent's skills directory,
// like `php artisan storage:link`. Run with `npm run ai:link`.
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readlinkSync,
  rmSync,
  symlinkSync,
} from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, '.ai', 'skills')

// Skills directory read by each agent, relative to the project root.
const targets = {
  'Claude Code': '.claude/skills',
  'Codex and others': '.agents/skills',
}

const skills = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(join(source, entry.name, 'SKILL.md')))
  .map((entry) => entry.name)

for (const [agent, target] of Object.entries(targets)) {
  const dir = join(root, target)
  mkdirSync(dir, { recursive: true })

  // Remove links left behind by skills deleted or renamed in .ai/skills/.
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (!lstatSync(path).isSymbolicLink()) continue
    const to = resolve(dir, readlinkSync(path))
    if (to.startsWith(source + sep) && !skills.includes(name)) {
      rmSync(path)
      console.log(`removed  ${target}/${name}`)
    }
  }

  for (const name of skills) {
    const path = join(dir, name)
    const to = relative(dir, join(source, name))
    const stat = lstatSync(path, { throwIfNoEntry: false })
    if (stat?.isSymbolicLink() && readlinkSync(path) === to) {
      console.log(`exists   ${target}/${name}`)
      continue
    }
    if (stat && !stat.isSymbolicLink()) {
      console.warn(`skipped  ${target}/${name}: a real file or folder is in the way (${agent})`)
      continue
    }
    if (stat) rmSync(path)
    // 'junction' lets Windows link folders without admin rights; other platforms ignore it.
    symlinkSync(to, path, 'junction')
    console.log(`linked   ${target}/${name} -> ${to}`)
  }
}
