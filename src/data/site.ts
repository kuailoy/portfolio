import { MdEmail } from 'react-icons/md'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import type { NavLink } from '@/components/TopNav'

// Text logo in the header
export const owner = 'ding.han'

// Header links
export const navLinks: NavLink[] = [
  { label: 'Projects', href: '/' },
  { label: 'About', href: '/about' },
]

// Sidebar contact links: Email · GitHub ↗ · LinkedIn ↗, each with an icon
// (brand icons from Simple Icons, as on the old site; email has no brand, so a plain envelope)
export const contactLinks: NavLink[] = [
  { label: 'Email', href: 'mailto:dinghan.work@gmail.com', icon: MdEmail },
  { label: 'GitHub', href: 'https://github.com/kuailoy', external: true, icon: SiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ding-h-7920202b8/', external: true, icon: SiLinkedin },
]

// Not shown on the home page: the About page's "Outside work" line
export const instagram = 'https://www.instagram.com/dingloow/'
export const photos = 'https://photos.handing.me/'

export const copyright = '© 2026 Ding Han'

export const headline = "Hello there, I'm Ding."

// The short version of the About page (content/about.mdx), agreed with the owner on 2026-12-24
export const bio =
  "I'm an IoT student at Savonia in Kuopio. Before that I spent five years as a front-end developer, " +
  'which also took me into data visualisation, CI/CD and Docker. An internship spent soldering PCBs and ' +
  "wiring relays got me hooked on hardware, and now I'm working towards whole systems. I start small, " +
  "iterate, and build what I need. I'm looking for an internship or part-time work in embedded, IoT or full-stack."

// Typing line under the headline ("I'm a <role>"). TypeIt parses HTML, hence the entities.
// Final form is decided in step 9.
export const roles = [
  { text: '&lt;frontend developer /&gt;', pause: 1500 },
  { text: '&lt;IoT student /&gt;', pause: 1000 },
  { text: '&lt;problem solver /&gt;', pause: 750 },
  { text: '&lt;lifelong learner /&gt;', pause: 750 },
]
