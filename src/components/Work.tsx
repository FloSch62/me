import type { ReactNode } from 'react'
import { useState } from 'react'
import type { Shot } from '../data/projects'
import { orgs, projects, repoUrl, shots } from '../data/projects'
import { IconPlay } from './icons'

function Picture({ shot, dark, href }: { shot: Shot; dark: boolean; href: string }) {
  return (
    <a className="shot" href={href} target="_blank" rel="noopener">
      <img
        src={dark ? shot.dark : shot.light}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading="lazy"
      />
    </a>
  )
}

/** The real client with sample hosts, straight from muxus.app. It only loads when asked to. */
function MuxusDemo({ dark }: { dark: boolean }) {
  const [live, setLive] = useState(false)
  if (live) {
    return (
      <iframe className="shot demo" src="https://muxus.app/demo/" title="Muxus with sample hosts" allow="fullscreen; clipboard-write" />
    )
  }
  return (
    <div className="demo-poster">
      <Picture shot={shots.muxus} dark={dark} href="https://muxus.app/" />
      <button onClick={() => setLive(true)}>
        <IconPlay />
        Try it right here
      </button>
    </div>
  )
}

function Links({ items }: { items: [string, string][] }) {
  return (
    <p className="links">
      {items.map(([label, href]) => (
        <a key={href} href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ))}
    </p>
  )
}

function Feature({ name, children, links, className, picture }: {
  name: string
  children: ReactNode
  links: [string, string][]
  className: string
  picture: ReactNode
}) {
  return (
    <article className={`feature ${className}`}>
      <div className="feature-text">
        <h3>{name}</h3>
        <div className="feature-copy">
          {children}
          <Links items={links} />
        </div>
      </div>
      {picture}
    </article>
  )
}

export function Features({ dark }: { dark: boolean }) {
  return (
    <section id="work" className="wrap work">
      <h2>What I work on</h2>
      <div className="maintained">
        <article>
          <h3>containerlab</h3>
          <p className="role">Active maintainer</p>
          <p>Runs network labs in containers, defined in a YAML file.</p>
          <Links
            items={[
              ['containerlab.dev', 'https://containerlab.dev'],
              ['Repo', 'https://github.com/srl-labs/containerlab'],
            ]}
          />
        </article>
        <article>
          <h3>clabernetes</h3>
          <p className="role">Active maintainer</p>
          <p>Runs containerlab topologies on a Kubernetes cluster.</p>
          <Links
            items={[
              ['c9s.run', 'https://c9s.run'],
              ['Repo', 'https://github.com/clabernetes/clabernetes'],
            ]}
          />
        </article>
      </div>
      <Feature
        className="feature-right"
        name="Containerlab apps"
        links={[
          ['containerlab.app', 'https://containerlab.app'],
          ['Repo', 'https://github.com/srl-labs/containerlab-app'],
        ]}
        picture={<Picture shot={shots.clab} dark={dark} href="https://containerlab.app" />}
      >
        <p>
          The GUI for containerlab. Draw a topology, deploy it, open a shell on a node or capture packets on a link.
          Available as a VS Code extension, in the browser and as a desktop app.
        </p>
      </Feature>
      <Feature
        className="feature-wide"
        name="Muxus"
        links={[
          ['muxus.app', 'https://muxus.app/'],
          ['Repo', 'https://github.com/FloSch62/muxus'],
        ]}
        picture={<MuxusDemo dark={dark} />}
      >
        <p>
          Terminal manager for SSH, SFTP, Telnet, serial, RDP and VNC. It reads your <code>~/.ssh/config</code>, so your
          hosts are already there.
        </p>
      </Feature>
      <Feature
        className="feature-left"
        name="Kubus"
        links={[
          ['kubus-app.dev', 'https://kubus-app.dev/'],
          ['Repo', 'https://github.com/FloSch62/Kubus'],
        ]}
        picture={<Picture shot={shots.kubus} dark={dark} href="https://kubus-app.dev/" />}
      >
        <p>
          Kubernetes GUI for all your clusters in one window. It has logs, shells, port forwards, metrics and Helm, and
          uses your local kubeconfig.
        </p>
      </Feature>
    </section>
  )
}

export function Index() {
  return (
    <section id="repos" className="wrap index">
      <h2>All the repos</h2>
      {orgs.map((org) => (
        <div className="index-org" key={org.id}>
          <div className="index-head">
            <h3>
              <a href={`https://github.com/${org.id}`} target="_blank" rel="noopener">
                {org.id}
              </a>
            </h3>
            <p>{org.intro}</p>
          </div>
          <ul>
            {projects
              .filter((p) => p.org === org.id)
              .map((p) => (
                <li key={p.name}>
                  <a href={repoUrl(p)} target="_blank" rel="noopener">
                    <strong>{p.name}</strong>
                    <span>{p.description}</span>
                    <em>{p.language}</em>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
