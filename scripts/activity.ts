// Saves the activity map of the public GitHub profile for the page to draw.
// Reads the page anyone can see, so nothing private can end up in here.
import { writeFile } from 'node:fs/promises'

const user = 'FloSch62'
const target = new URL('../src/data/activity.json', import.meta.url)

const response = await fetch(`https://github.com/users/${user}/contributions`, { signal: AbortSignal.timeout(20_000) })
if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

const days = [...(await response.text()).matchAll(/<td[^>]*>/g)]
  .map(([cell]) => ({ date: cell.match(/data-date="([\d-]+)"/)?.[1], level: cell.match(/data-level="([0-4])"/)?.[1] }))
  .filter((day): day is { date: string; level: string } => Boolean(day.date && day.level))
  .sort((a, b) => a.date.localeCompare(b.date))

// A year, starting on a Sunday. Anything else means the page has changed.
if (days.length < 358 || days.length > 378 || new Date(days[0].date).getUTCDay() !== 0) {
  throw new Error(`Expected a year of days, found ${days.length}`)
}

await writeFile(target, JSON.stringify({ from: days[0].date, levels: days.map((day) => day.level).join('') }) + '\n')
console.log(`${days.length} days from ${days[0].date}`)
