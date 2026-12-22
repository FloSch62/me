import clabDark from '../assets/shots/clab-dark.webp'
import clabLight from '../assets/shots/clab-light.webp'
import kubusDark from '../assets/shots/kubus-dark.webp'
import kubusLight from '../assets/shots/kubus-light.webp'
import muxusDark from '../assets/shots/muxus-dark.webp'
import muxusLight from '../assets/shots/muxus-light.webp'

export type OrgId = 'srl-labs' | 'clabernetes' | 'eda-labs' | 'FloSch62'

export interface Shot {
  light: string
  dark: string
  width: number
  height: number
  alt: string
}

export interface Project {
  name: string
  org: OrgId
  description: string
  language: string
  /** Website or docs, when there is something better to open than the repo. */
  site?: string
}

export interface Org {
  id: OrgId
  intro: string
}

export const orgs: Org[] = [
  {
    id: 'srl-labs',
    intro:
      'Home of containerlab and the tools around it. I am an active maintainer.',
  },
  {
    id: 'clabernetes',
    intro: 'containerlab on Kubernetes. I am an active maintainer here too.',
  },
  {
    id: 'eda-labs',
    intro:
      'The open side of Nokia EDA, our automation platform for data-center fabrics. My part is editor tooling, connectors and labs.',
  },
  {
    id: 'FloSch62',
    intro: 'My own repos.',
  },
]

export const shots = {
  clab: {
    light: clabLight,
    dark: clabDark,
    width: 1800,
    height: 1125,
    alt: 'The containerlab topology editor: two spines, four leaves and four clients, with the YAML file next to the drawing',
  },
  muxus: {
    light: muxusLight,
    dark: muxusDark,
    width: 1800,
    height: 1116,
    alt: 'Muxus with a host tree on the left and three terminal panes on one server',
  },
  kubus: {
    light: kubusLight,
    dark: kubusDark,
    width: 1800,
    height: 1118,
    alt: 'Kubus network metrics: cluster traffic over time, the busiest pods and the links between them',
  },
} satisfies Record<string, Shot>

export const projects: Project[] = [
  {
    name: 'containerlab',
    org: 'srl-labs',
    description: 'Container-based networking labs, described in a topology file.',
    language: 'Go',
    site: 'https://containerlab.dev',
  },
  {
    name: 'containerlab-app',
    org: 'srl-labs',
    description: 'The containerlab UI for VS Code, the browser and the desktop, from one codebase.',
    language: 'TypeScript',
    site: 'https://containerlab.app',
  },
  {
    name: 'clab-api-server',
    org: 'srl-labs',
    description: 'REST API for running containerlab on a remote machine.',
    language: 'Go',
    site: 'https://srl-labs.github.io/clab-api-server/',
  },
  {
    name: 'clab-io-draw',
    org: 'srl-labs',
    description: 'Turns containerlab topologies into draw.io diagrams, and back.',
    language: 'Python',
  },
  {
    name: 'wsl-containerlab',
    org: 'srl-labs',
    description: 'A WSL distribution with containerlab ready to go, for Windows laptops.',
    language: 'Shell',
  },
  {
    name: 'clabernetes',
    org: 'clabernetes',
    description: 'Kubernetes controller that deploys containerlab topologies into a cluster.',
    language: 'Go',
    site: 'https://c9s.run',
  },
  {
    name: 'vscode-eda',
    org: 'eda-labs',
    description: 'Browse, edit and apply EDA resources from VS Code.',
    language: 'TypeScript',
  },
  {
    name: 'cable-map',
    org: 'eda-labs',
    description: 'EDA app that shows how the fabric is cabled, with front panels and cable tables.',
    language: 'TypeScript',
  },
  {
    name: 'clab-connector',
    org: 'eda-labs',
    description: 'Brings a running containerlab topology into EDA.',
    language: 'Python',
  },
  {
    name: 'topo-builder',
    org: 'eda-labs',
    description: 'Draw a fabric, get the EDA NetworkTopology for it.',
    language: 'TypeScript',
    site: 'https://topobuilder.x.eda.dev/',
  },
  {
    name: 'eda-telemetry-lab',
    org: 'eda-labs',
    description: 'A streaming telemetry lab with dashboards, ready to run.',
    language: 'Python',
  },
  {
    name: 'eda-netbox-lab',
    org: 'eda-labs',
    description: 'EDA with NetBox as the source of truth, wired up end to end.',
    language: 'Python',
  },
  {
    name: 'wsl-eda',
    org: 'eda-labs',
    description: 'A WSL distribution for running EDA on Windows.',
    language: 'Shell',
  },
  {
    name: 'muxus',
    org: 'FloSch62',
    description: 'Terminal manager for SSH, SFTP, Telnet, serial, RDP and VNC.',
    language: 'TypeScript',
    site: 'https://muxus.app/',
  },
  {
    name: 'Kubus',
    org: 'FloSch62',
    description: 'Kubernetes GUI that shows all your clusters in one window.',
    language: 'TypeScript',
    site: 'https://kubus-app.dev/',
  },
  {
    name: 'recall',
    org: 'FloSch62',
    description: 'Turns markdown files into study decks with spaced repetition.',
    language: 'TypeScript',
    site: 'https://flosch62.github.io/recall/',
  },
  {
    name: 'mkdocs-editor',
    org: 'FloSch62',
    description: 'Visual editor for MkDocs Material and Zensical pages, all client-side.',
    language: 'TypeScript',
  },
  {
    name: 'srsim-hw-schema',
    org: 'FloSch62',
    description: 'Hardware schemas for SR-SIM, generated from the Nokia appendices.',
    language: 'TypeScript',
    site: 'https://flosch62.github.io/srsim-hw-schema/',
  },
  {
    name: 'clab-mcp-server',
    org: 'FloSch62',
    description: 'MCP server for containerlab.',
    language: 'Go',
  },
  {
    name: 'eda-embeddingsearch',
    org: 'FloSch62',
    description: 'Ask in plain English, get an EDA query back.',
    language: 'Go',
  },
  {
    name: 'go-test2html',
    org: 'FloSch62',
    description: 'Readable HTML reports from go test output.',
    language: 'JavaScript',
  },
]

export const repoUrl = (p: Project) => `https://github.com/${p.org}/${p.name}`

export interface Station {
  year: string
  what: string
}

export const career: Station[] = [
  { year: '2004', what: 'Electronics technician apprenticeship at an automotive supplier' },
  { year: '2008', what: 'Maintenance technician for industrial robots and PLC lines' },
  { year: '2011', what: 'State-certified engineer, then software developer in intralogistics' },
  { year: '2013', what: 'Dual student at Alcatel-Lucent' },
  { year: '2016', what: 'Alcatel-Lucent becomes Nokia, IP integration' },
  { year: '2017', what: 'SDN integration with Nuage' },
  { year: '2021', what: 'Network automation for data-center fabrics' },
  { year: 'now', what: 'Maintaining containerlab and clabernetes, building tools for Nokia EDA' },
]

export const links = {
  github: 'https://github.com/FloSch62',
  linkedin: 'https://www.linkedin.com/in/florian-schwarz-812a34145/',
  source: 'https://github.com/FloSch62/me',
}
