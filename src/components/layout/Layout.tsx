import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface LayoutProps {
  children: React.ReactNode
  /** Decoration fixed behind the whole page; give it a negative z-index. */
  background?: React.ReactNode
}

export function Layout({ children, background }: LayoutProps) {
  return (
    <div className="isolate min-h-screen bg-navy-950">
      {background}
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
