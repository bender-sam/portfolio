import type { TechTag } from '../../types'

interface BadgeProps {
  tag: TechTag
}

const categoryColors: Record<TechTag['category'], string> = {
  language: 'border-cyan-400/30 text-cyan-300 bg-cyan-400/5',
  framework: 'border-violet-400/30 text-violet-300 bg-violet-400/5',
  tool: 'border-amber-400/30 text-amber-300 bg-amber-400/5',
  cloud: 'border-emerald-400/30 text-emerald-300 bg-emerald-400/5',
  database: 'border-rose-400/30 text-rose-300 bg-rose-400/5',
}

export function Badge({ tag }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 font-mono text-xs ${categoryColors[tag.category]}`}
    >
      {tag.name}
    </span>
  )
}
