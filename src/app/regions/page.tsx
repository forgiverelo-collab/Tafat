import type { Metadata } from 'next'
import RegionsContent from './Content'

export const metadata: Metadata = {
  title: 'Zones desservies',
  description: 'Électricien certifié RBQ desservant Montréal, Laval, Rive-Nord, Rive-Sud, Longueuil, Brossard, Terrebonne et environs.',
}

export default function RegionsPage() {
  return <RegionsContent />
}
