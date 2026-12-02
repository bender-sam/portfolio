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

export interface ContactFormData {
  name: string
  email: string
  message: string
}

export type Theme = 'light' | 'dark'

export type AnimationVariant = 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scale'
