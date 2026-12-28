import type { Metadata } from 'next'
import { profile } from '@/data/profile'
import type { Project } from '@/data/projects'

export function pageMeta(project?: Project): Metadata {
  const title = project
    ? project.title + ' — ' + profile.name
    : profile.name + ' — Finance, Strategy & Technology'
  const description = project?.description ?? profile.intro
  const url = project ? '/work/' + project.slug : '/'
  const images = [
    {
      url: '/og/' + (project?.slug ?? 'home') + '.jpg',
      width: 1200,
      height: 630,
      alt: title + ' against a sunset over desert dunes',
    },
  ]
  return {
    title: project?.title ?? title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: profile.name, title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
