import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import SplitRail from '../SplitRail.js'

// Site stylesheets restyle the bar through [data-taylorurl-bar] and [data-tu-right], and a site's
// prerender fails without the first, so dropping either breaks the sites that use it.
const cases = []

function check(name, ok, detail) {
  cases.push({ name, ok, detail })
}

const withVersion = renderToStaticMarkup(createElement(SplitRail, { version: '2026.35.3' }))
const bare = renderToStaticMarkup(createElement(SplitRail))
const dated = renderToStaticMarkup(createElement(SplitRail, { year: 2019 }))

check(
  'carries the bar marker',
  withVersion.includes('data-taylorurl-bar'),
  withVersion.slice(0, 60)
)
check(
  'carries the right-hand group marker',
  withVersion.includes('data-tu-right'),
  'no [data-tu-right]'
)
check('links home', withVersion.includes('href="https://www.taylorurl.com"'), 'no home link')
check(
  'links to status',
  withVersion.includes('href="https://www.taylorurl.com/status"'),
  'no status link'
)

const attribution = (withVersion.match(/href="https:\/\/www\.taylorurl\.com"/g) || []).length
check('signs the page exactly once', attribution === 1, `${attribution} attribution link(s)`)

check('shows the version it was given', withVersion.includes('2026.35.3'), 'version missing')
check('omits the version when given none', !/\d+\.\d+\.\d+/.test(bare), bare)
check('shows the year it was given', dated.includes('2019'), 'year not honoured')

// The bar reads the year in Chicago, which trails UTC in the last hours of December.
const chicagoYear = new Date().toLocaleString('en-US', {
  timeZone: 'America/Chicago',
  year: 'numeric',
})
check('falls back to the current year in Chicago', bare.includes(chicagoYear), 'no year rendered')

// The bar shows the footer's background, so it sets no color of its own.
check('paints no ground', withVersion.includes('background: transparent'), 'ground is painted')
check('mixes its ink from the host', withVersion.includes('currentColor'), 'ink is hardcoded')

const failed = cases.filter(c => !c.ok)
for (const c of cases)
  console.log(`${c.ok ? 'ok  ' : 'FAIL'} ${c.name}${c.ok ? '' : ` — ${c.detail}`}`)
console.log(`\n${cases.length} case(s), ${failed.length} failing`)
process.exit(failed.length ? 1 : 0)
