import LandingPage from '@/components/LandingPage'
import { getLandingPage } from '@/data/landingPages'

const page = getLandingPage('pet-sitter-platform')

export default function PetSitterPlatformPage() {
  return <LandingPage page={page} />
}
