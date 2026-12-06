/**
 * Renders the GitHub stats and top languages cards, in a dark and a light variant, into the
 * directory given as the first argument. Reads the GitHub token from PAT_1, the variable the
 * core package expects.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { api, topLangs } from '@stats-organization/github-readme-stats-core'

const outDir = process.argv[2]
const username = process.env.GITHUB_REPOSITORY_OWNER || 'boylin0'

/** Both cards share this width so they line up side by side. */
const CARD_WIDTH = '420'

/** Light colors are GitHub Primer tokens for the light theme. */
const themes = {
  '': {
    bg_color: '000000',
    title_color: '39ff14',
    icon_color: '39ff14',
    ring_color: '39ff14',
    text_color: '39ff14',
    hide_border: 'true',
  },
  '-light': {
    bg_color: 'ffffff',
    title_color: '1a7f37',
    icon_color: '1a7f37',
    ring_color: '1a7f37',
    text_color: '1f2328',
    border_color: 'd1d9e0',
  },
}

const cards = [
  ['stats', api, { show_icons: 'true', custom_title: `${username}'s GitHub Stats` }],
  ['top-langs', topLangs, { layout: 'compact', langs_count: '8', hide: 'rust' }],
]

await mkdir(outDir, { recursive: true })
for (const [suffix, theme] of Object.entries(themes)) {
  for (const [name, render, options] of cards) {
    const file = `${name}${suffix}.svg`
    const result = await render({ username, card_width: CARD_WIDTH, ...theme, ...options })
    if (String(result.status).startsWith('error') || !result.content) {
      throw new Error(`render ${file}: ${result.status}`)
    }
    await writeFile(path.join(outDir, file), result.content)
  }
}
