import type { Metadata } from 'next'
import ContactContent from './Content'

export const metadata: Metadata = {
  title: 'Contact & Devis gratuit',
  description: 'Demandez un devis gratuit en 24h. Électricien certifié RBQ disponible 24/7 à Montréal. Appelez le +1 514 506-8387.',
}

export default function ContactPage() {
  return <ContactContent />
}
