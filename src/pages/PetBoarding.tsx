import LandingPage from '@/components/LandingPage'
import { getLandingPage } from '@/data/landingPages'

const page = getLandingPage('pet-boarding')

export default function PetBoardingPage() {
  return <LandingPage page={page} />
}
