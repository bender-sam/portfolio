export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'email' | string
  url: string
  icon: string
}

export interface TechTag {
  name: string
  category: 'language' | 'framework' | 'tool' | 'cloud' | 'database'
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  techStack: TechTag[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  featured: boolean
  status: 'completed' | 'in-progress' | 'archived'
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string | 'present'
  location: string
  remote: boolean
  bullets: string[]
  techUsed: TechTag[]
  logoUrl?: string
}

export interface SkillGroup {
  category: string
  skills: TechTag[]
}

export interface MusicEntry {
  title: string
  detail?: string
  note?: string
  url?: string
  /** YYYY-MM-DD. Shows an "Upcoming" label through the end of that day. */
  date?: string
}

export interface MusicCreditGroup {
  category: string
  credits: MusicEntry[]
}

export interface MusicVideo extends MusicEntry {
  embedUrl: string
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}

export type Theme = 'light' | 'dark'

export type AnimationVariant = 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scale'
