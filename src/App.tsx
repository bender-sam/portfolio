import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Layout } from './components/layout'
import {
  Hero,
  About,
  Experience,
  Skills,
  Contact,
  MusicHero,
  MusicAbout,
  MusicCompanies,
  MusicCredits,
  MusicExperience,
} from './components/sections'
import { ParticleCanvas } from './components/ui'

function HomePage() {
  const { hash } = useLocation()

  // Arriving from another page through a section link such as /#about
  useEffect(() => {
    document.title = 'Samuel Bender | Senior Software Engineer'
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash])

  return (
    <Layout>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </Layout>
  )
}

function MusicPage() {
  const [previewingEngineer, setPreviewingEngineer] = useState(false)

  useEffect(() => {
    document.title = 'Samuel Bender | Professional Violist'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <Layout
      background={
        <ParticleCanvas
          variant={previewingEngineer ? 'code' : 'notes'}
          className="pointer-events-none fixed top-0 left-0 -z-10 h-lvh w-full"
        />
      }
    >
      <MusicHero onPreviewEngineer={setPreviewingEngineer} />
      <MusicCompanies />
      <MusicAbout />
      <MusicCredits />
      <MusicExperience />
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/music" element={<MusicPage />} />
      </Routes>
    </BrowserRouter>
  )
}
