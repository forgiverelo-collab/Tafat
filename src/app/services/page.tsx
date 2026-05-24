import type { Metadata } from 'next'
import ServicesContent from './Content'

export const metadata: Metadata = {
  title: 'Services électriques',
  description: 'Contrôles industriels, panneaux de distribution, câblage commercial, urgences 24/7 et inspection RBQ à Montréal.',
}

export default function ServicesPage() {
  return <ServicesContent />
}
