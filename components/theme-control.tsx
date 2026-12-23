'use client'
import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import type { Locale } from '@/lib/content'
const key = 'ca-theme'
const get = () => document.documentElement.dataset.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
const subscribe = (change: () => void) => {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  function sync() { change() }
  try { const saved = localStorage.getItem(key); if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved } catch { /* No storage */ }
  media.addEventListener('change', sync)
  window.addEventListener('ca-theme-change', sync)
  return () => { media.removeEventListener('change', sync); window.removeEventListener('ca-theme-change', sync) }
}
export default function ThemeControl({ locale }: { locale: Locale }) {
  const theme = useSyncExternalStore(subscribe, get, () => 'light')
  return <button className="icon-button" type="button" aria-label={locale === 'pt' ? 'Alternar tema' : 'Toggle theme'} title={locale === 'pt' ? 'Alternar tema' : 'Toggle theme'} onClick={() => {
    const next = theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = next
    try { localStorage.setItem(key, next) } catch { /* No storage */ }
    window.dispatchEvent(new Event('ca-theme-change'))
  }}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button>
}
