import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Amubja Containers | Corrugated Box Manufacturer Since 1989',
  description: 'Learn about Amubja Containers, founded by Govind Patel and Girish Patel in 1989. Premium corrugated box manufacturing in Chhatral GiDC, Gujarat.',
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
