'use client'

import dynamic from 'next/dynamic'
import { Navbar } from '@/components/Navbar'
import { VideoSection, SocialProof, ProblemSolution, Features, UseCases, Integrations, FAQ, FinalCTA, Footer, ROICalculator } from '@/components/Sections'

// Dynamic import for Spline to avoid SSR issues
const Hero = dynamic(() => import('@/components/Hero').then(mod => mod.Hero), {
  ssr: false,
  loading: () => (
    <section className="relative min-h-screen flex items-center justify-center pt-16 bg-navy-900">
      <div className="text-center">
        <div className="loader mx-auto mb-4"></div>
        <p className="text-gray-400">Loading 3D Experience...</p>
      </div>
    </section>
  )
})

// Replace with your Spline scene URL
// Get your free scene at: https://my.spline.design/
const SPLINE_SCENE = 'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode'

export default function Home() {
  return (
    <main className="min-h-screen bg-navy-900">
      <Navbar />
      <Hero splineScene={SPLINE_SCENE} />
      <VideoSection />
      <SocialProof />
      <ProblemSolution />
      <Features />
      <ROICalculator />
      <UseCases />
      <Integrations />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
