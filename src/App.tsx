import { HashRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout'
import { Hero, About, Experience, Skills, Contact } from './components/sections'

function HomePage() {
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

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </HashRouter>
  )
}
