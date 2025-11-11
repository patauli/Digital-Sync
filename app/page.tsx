import { Navigation } from "@/components/navigation"
import { WhatsAppChat } from "@/components/whatsapp-chat"
import { VideoBanner } from "@/components/video-banner"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ServicesOverview } from "@/components/services-overview"
import { TwitterFeed } from "@/components/twitter-feed"
import { GoogleReviews } from "@/components/google-reviews"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import InteractiveGlobeClient from "@/components/interactive-globe-client"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <VideoBanner />
        <HeroSection />
        <StatsSection />
        <ServicesOverview />
        <InteractiveGlobeClient />
        <GoogleReviews />
        <TwitterFeed />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppChat />
    </div>
  )
}
