import { Home, Info, Layers, Package, Phone, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/* Contact details from the AIVC copy strategy (confirm before launch). */
const PHONE_NUMBER = '2349013726065'

export const PHONE_DISPLAY = '+234 901 372 6065'
export const PHONE_URL = `tel:+${PHONE_NUMBER}`

export const ADDRESS = '26 Ozobu Street, Idaw River, Enugu, Nigeria'

/* No public email, WhatsApp number or social handles are in the copy yet. */

export interface NavLink {
  label: string
  href: string
  icon: LucideIcon
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: Info },
  { label: 'Products', href: '#products', icon: Package },
  { label: 'Why AIVC', href: '#why', icon: Layers },
  { label: 'Process', href: '#process', icon: Settings },
  { label: 'Contact', href: '#contact', icon: Phone },
]
