/// <reference types="node" />
import { readFileSync, writeFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import home from './main'
import callback from './work/callback'
import shipyard from './work/shipyard'
import soldra from './work/soldra'

// The last build step: puts each page's HTML into its file, so it shows before the script loads.
const pages = {
  'dist/index.html': home,
  'dist/work/callback/index.html': callback,
  'dist/work/shipyard/index.html': shipyard,
  'dist/work/soldra/index.html': soldra,
}

for (const [file, page] of Object.entries(pages)) {
  const [before, after] = readFileSync(file, 'utf8').split('<div id="root"></div>')
  writeFileSync(file, `${before}<div id="root">${renderToString(page)}</div>${after}`)
}
