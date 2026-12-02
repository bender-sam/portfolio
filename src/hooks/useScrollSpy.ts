import { useState, useEffect } from 'react'

export function useScrollSpy(sectionIds: string[], offset: number = 100): string {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const handleScroll = (): void => {
      // A short last section can't scroll up to the offset, so treat the page bottom as reaching it
      const { scrollHeight } = document.documentElement
      const atBottom = window.scrollY + window.innerHeight >= scrollHeight - 2
      if (atBottom && window.scrollY > 0 && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      const scrollY = window.scrollY + offset

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i])
        if (section && section.offsetTop <= scrollY) {
          setActiveId(sectionIds[i])
          return
        }
      }

      setActiveId('')
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeId
}
