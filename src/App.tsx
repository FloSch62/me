import { useEffect, useState } from 'react'
import Activity from './components/Activity'
import { IconMoon, IconSun } from './components/icons'
import Portrait from './components/Portrait'
import { Features, Index } from './components/Work'
import { career, links } from './data/projects'

export default function App() {
  // index.html sets the theme before the first paint.
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const changeTheme = (next: boolean) => {
    setDark(next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <>
      <header className="wrap top">
        <a className="top-name" href="#top">
          flosch.me
        </a>
        <nav aria-label="Page">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#repos">Repos</a>
        </nav>
        <button
          className="tool"
          onClick={() => changeTheme(!dark)}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <IconSun /> : <IconMoon />}
        </button>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div className="hero-text">
            <h1>FloSch</h1>
            <p className="hero-lead">
              aka Florian Schwarz. I automate <span className="whole">data-center</span> networks at Nokia and I'm an active
              maintainer of{' '}
              <a href="https://containerlab.dev" target="_blank" rel="noopener">
                containerlab
              </a>{' '}
              and{' '}
              <a href="https://c9s.run" target="_blank" rel="noopener">
                clabernetes
              </a>
              .
            </p>
            <p className="links">
              <a href={links.github} target="_blank" rel="noopener">
                GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </p>
          </div>
          <Portrait dark={dark} />
        </section>

        <div className="wrap">
          <Activity />
        </div>

        <section id="about" className="wrap about">
          <div className="about-text">
            <h2>About me</h2>
            <p>
              I'm an electronics technician by training. Before I got into networking I repaired industrial robots and
              PLC lines, then wrote software for warehouse systems.
            </p>
            <p>
              I've been at Nokia since 2013, when it was still Alcatel-Lucent. I work on data-center automation, maintain
              containerlab and clabernetes, and write tools like Muxus and Kubus.
            </p>
          </div>
          <dl className="career">
            {career.map((station) => (
              <div key={station.year}>
                <dt>{station.year}</dt>
                <dd>{station.what}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Features dark={dark} />
        <Index />
      </main>

      <footer className="wrap foot">
        <span>Florian Schwarz, {new Date().getFullYear()}</span>
        <p className="links">
          <a href={links.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={links.source} target="_blank" rel="noopener">
            Source of this page
          </a>
        </p>
      </footer>
    </>
  )
}
