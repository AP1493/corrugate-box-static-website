import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products - Amubja Containers | Premium Corrugated Boxes',
  description: 'Explore our wide range of premium corrugated boxes. All sizes, GSM, colors, and paper grades available.',
}

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
