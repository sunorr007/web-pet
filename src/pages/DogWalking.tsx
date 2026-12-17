import LandingPage from '@/components/LandingPage'
import { getLandingPage } from '@/data/landingPages'

const page = getLandingPage('dog-walking')

export default function DogWalkingPage() {
  return <LandingPage page={page} />
}
