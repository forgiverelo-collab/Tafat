import type { Metadata } from 'next'
import AProposContent from './Content'

export const metadata: Metadata = {
  title: 'À propos',
  description: "Électricien maître certifié RBQ et CMEQ. 15+ ans d'expérience en électricité industrielle et commerciale à Montréal.",
}

export default function AProposPage() {
  return <AProposContent />
}
