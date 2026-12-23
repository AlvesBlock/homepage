import type { Metadata } from 'next'
import type { Locale } from './content'
export const siteUrl = 'https://chalves.netlify.app'
export function portfolioMetadata(locale: Locale): Metadata {
  const en = locale === 'en'
  const title = en ? 'Carlos Alves — Software Engineering & Digital Innovation' : 'Carlos Alves — Engenharia de Software & Inovação Digital'
  const description = en ? 'Systems analyst and software engineer focused on web, mobile, AI, data and cybersecurity.' : 'Analista de sistemas e profissional de engenharia de software com foco em web, mobile, inteligência artificial, dados e segurança digital.'
  const url = en ? '/en/' : '/'
  return {
    metadataBase: new URL(siteUrl), title, description,
    alternates: { canonical: url, languages: { 'pt-BR': '/', en: '/en/', 'x-default': '/' }},
    openGraph: { title, description, url, type: 'website', locale: en ? 'en_US' : 'pt_BR', images: [{ url: '/carlos-alves.webp', alt: 'Carlos Henrique Alves' }] },
    twitter: { card: 'summary', title, description, images: ['/carlos-alves.webp'] },
    icons: { icon: '/favicon.png' },
  }
}
