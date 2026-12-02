import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
