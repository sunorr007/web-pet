import LandingPage from '@/components/LandingPage'
import { getLandingPage } from '@/data/landingPages'

const page = getLandingPage('cat-feeding')

export default function CatFeedingPage() {
  return <LandingPage page={page} />
}
