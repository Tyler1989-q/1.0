import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import PageHero from '../components/predictions/PageHero'
import WinnerOdds from '../components/predictions/WinnerOdds'
import BracketVisualizer from '../components/predictions/BracketVisualizer'
import MatchSimulator from '../components/predictions/MatchSimulator'
import KeyMatchups from '../components/predictions/KeyMatchups'
import DarkHorseSection from '../components/predictions/DarkHorseSection'

export default function Predictions() {
  useDocumentTitle('夺冠预测 — 2026世界杯')

  return (
    <div>
      <PageHero />
      <WinnerOdds />
      <BracketVisualizer />
      <MatchSimulator />
      <KeyMatchups />
      <DarkHorseSection />
    </div>
  )
}
