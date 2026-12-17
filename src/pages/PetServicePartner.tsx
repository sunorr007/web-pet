import LandingPage from '@/components/LandingPage'
import { getLandingPage } from '@/data/landingPages'

const page = getLandingPage('pet-service-partner')

export default function PetServicePartnerPage() {
  return <LandingPage page={page} />
}
