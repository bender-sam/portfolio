import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'TypeScript', category: 'language' },
      { name: 'JavaScript', category: 'language' },
      { name: 'Go', category: 'language' },
      { name: 'Rust', category: 'language' },
      { name: 'Python', category: 'language' },
      { name: 'SQL', category: 'language' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React', category: 'framework' },
      { name: 'Next.js', category: 'framework' },
      { name: 'Node.js', category: 'framework' },
      { name: 'Express', category: 'framework' },
      { name: 'Django', category: 'framework' },
      { name: 'Tailwind CSS', category: 'framework' },
    ],
  },
  {
    category: 'Tools & Infrastructure',
    skills: [
      { name: 'Docker', category: 'tool' },
      { name: 'Kubernetes', category: 'tool' },
      { name: 'Kafka', category: 'tool' },
      { name: 'Terraform', category: 'tool' },
      { name: 'Git', category: 'tool' },
      { name: 'CI/CD', category: 'tool' },
    ],
  },
  {
    category: 'Cloud & Databases',
    skills: [
      { name: 'AWS', category: 'cloud' },
      { name: 'GCP', category: 'cloud' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'MongoDB', category: 'database' },
      { name: 'Redis', category: 'database' },
      { name: 'DynamoDB', category: 'database' },
    ],
  },
]
