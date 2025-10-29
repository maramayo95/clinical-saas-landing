import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Problems } from "@/components/problems"
import { Features } from "@/components/features"
import { Benefits } from "@/components/benefits"
import { Security } from "@/components/security"
import { Integrations } from "@/components/integrations"
import { Pricing } from "@/components/pricing"
import { Testimonials } from "@/components/testimonials"
import { Demo } from "@/components/demo"
import { FAQ } from "@/components/faq"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Features />
        <Benefits />
        <Security />
        <Integrations />
        <Pricing />
        <Testimonials />
        <Demo />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
