import { MdEmail } from 'react-icons/md'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import type { NavLink } from '@/components/TopNav'

// Text logo in the header
export const owner = 'ding.han'

// Header links. About is added in step 5, once the page exists.
export const navLinks: NavLink[] = [{ label: 'Projects', href: '/' }]

// Sidebar contact links: Email · GitHub ↗ · LinkedIn ↗, each with an icon
// (brand icons from Simple Icons, as on the old site; email has no brand, so a plain envelope)
export const contactLinks: NavLink[] = [
  { label: 'Email', href: 'mailto:dinghan.work@gmail.com', icon: MdEmail },
  { label: 'GitHub', href: 'https://github.com/kuailoy', external: true, icon: SiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ding-h-7920202b8/', external: true, icon: SiLinkedin },
]

// Not shown on the home page; goes to the About page's "Outside work" section (step 5)
export const instagram = 'https://www.instagram.com/dingloow/'

export const headline = "Hello there, I'm Ding."

// TODO(review): draft bio, confirm the wording and facts
export const bio =
  "I'm a third-year IoT student with internships in embedded systems and IoT platform development. " +
  'Before that, I spent five years in front-end, building DevOps and CI/CD tools, cloud documents and data visualisation.'

// Typing line under the headline ("I'm a <role>"). TypeIt parses HTML, hence the entities.
// Final form is decided in step 9.
export const roles = [
  { text: '&lt;frontend developer /&gt;', pause: 1500 },
  { text: '&lt;IoT student /&gt;', pause: 1000 },
  { text: '&lt;problem solver /&gt;', pause: 750 },
  { text: '&lt;lifelong learner /&gt;', pause: 750 },
]
