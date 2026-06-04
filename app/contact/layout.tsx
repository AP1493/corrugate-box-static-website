import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Amubja Containers | Get a Quote',
  description: 'Contact Amubja Containers for premium corrugated boxes. Located in Chhatral GIDC, Gujarat. Get a quote today.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
