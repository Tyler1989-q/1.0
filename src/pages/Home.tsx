import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import HeroSection from './home/HeroSection'
import StatsSection from './home/StatsSection'
import GroupsOverview from './home/GroupsOverview'
import Storylines from './home/Storylines'
import Timeline from './home/Timeline'
import NewsSection from './home/NewsSection'
import CTASection from './home/CTASection'
import FAQSection from './home/FAQSection'

export default function Home() {
  useDocumentTitle('2026 FIFA World Cup — 首页')

  return (
    <div>
      <HeroSection />
      <StatsSection />
      <GroupsOverview />
      <Storylines />
      <Timeline />
      <NewsSection />
      <CTASection />
      <FAQSection />
    </div>
  )
}
