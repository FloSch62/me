import type { CSSProperties } from 'react'
import activity from '../data/activity.json'
import { links } from '../data/projects'

const CELL = 10
/** How much of its cell a day fills, from a quiet one to a busy one. */
const sizes = [1.6, 4.2, 6, 7.8, 9.2]
const weeks = Math.ceil(activity.levels.length / 7)

/** The GitHub activity map, drawn with the squares and the light of the portrait above it. */
export default function Activity() {
  return (
    <a className="activity" href={links.github} target="_blank" rel="noopener">
      {/* Narrow screens keep the height and lose the older weeks on the left. */}
      <svg viewBox={`0 0 ${weeks * CELL} ${7 * CELL}`} preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {[...activity.levels].map((digit, i) => {
          const level = Number(digit)
          const week = Math.floor(i / 7)
          const size = sizes[level]
          return (
            <rect
              key={i}
              className={level ? 'day' : 'day day-quiet'}
              x={week * CELL + (CELL - size) / 2}
              y={(i % 7) * CELL + (CELL - size) / 2}
              width={size}
              height={size}
              style={{ '--at': `${Math.round((week / (weeks - 1)) * 100)}%`, '--week': week } as CSSProperties}
            />
          )
        })}
      </svg>
      <span>My GitHub activity</span>
    </a>
  )
}
