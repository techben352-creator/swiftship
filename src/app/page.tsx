import Hero from "@/components/home/Hero"
import Services from "@/components/home/Services"
import HowItWorks from "@/components/home/HowItWorks"
import Testimonials from "@/components/home/Testimonials"
import QuoteCalculator from "@/components/home/QuoteCalculator"
import CTABanner from "@/components/home/CTABanner"



export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <Testimonials />
      <QuoteCalculator />
      <CTABanner />
    </main>
  )
}
