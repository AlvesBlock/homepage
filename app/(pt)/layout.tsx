import "@fontsource-variable/manrope"
import '../globals.css'
import { portfolioMetadata } from '@/lib/metadata'
export const metadata = portfolioMetadata('pt')
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" suppressHydrationWarning><body>{children}</body></html>
}
