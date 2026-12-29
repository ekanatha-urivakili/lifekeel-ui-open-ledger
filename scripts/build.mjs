// Compiles the TypeScript and joins the stylesheets into dist/.
import { execFileSync } from 'node:child_process'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
rmSync(path.join(root, 'dist'), { recursive: true, force: true })
execFileSync(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.build.json'], { cwd: root, stdio: 'inherit' })

const styles = path.join(root, 'src/styles')
const index = readFileSync(path.join(styles, 'index.css'), 'utf8')
const css = index.replace(/@import '\.\/(.+?)';/g, (_, file) => readFileSync(path.join(styles, file), 'utf8').trimEnd())
writeFileSync(path.join(root, 'dist/styles.css'), css)
console.log('wrote dist/')
