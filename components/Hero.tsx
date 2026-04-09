'use client'

import { useEffect, useState, useRef } from 'react'
import { Play, ChevronDown } from 'lucide-react'

interface HeroProps {
  splineScene: string
}

export function Hero({ splineScene }: HeroProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [showHero, setShowHero] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Trigger entrance animation after Spline loads
    const timer = setTimeout(() => {
      setShowHero(true)
      setIsLoaded(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Preloader Overlay */}
      <div 
        className={`fixed inset-0 z-50 bg-navy-900 flex items-center justify-center transition-transform duration-1000 ease-in-out ${
          showHero ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <h1 
          className={`font-space text-4xl md:text-6xl font-bold gradient-text transition-all duration-700 ${
            showHero ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
          }`}
          style={{
            textShadow: '0 0 30px rgba(59, 130, 246, 0.5), 0 0 60px rgba(245, 158, 11, 0.3)'
          }}
        >
          ROYALSFLOW
        </h1>
      </div>

      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-navy-900/60 z-10" />
        {splineScene && (
          <SplineWrapper scene={splineScene} />
        )}
      </div>
      
      {/* Content */}
      <div 
        ref={contentRef}
        className={`relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
          showHero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-space font-bold leading-tight mb-6">
          <span className="gradient-text">Turn YouTube Ads</span>
          <br />
          Into Your Biggest
          <br />
          <span className="text-white">Competitive Advantage</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 mt-8">
          Royalsflow uses AI to analyze thousands of YouTube ads and generates actionable brand ideas in minutes—so you can stop guessing and start outranking your competition.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="btn-primary text-lg px-8 py-4">
            Start Free Analysis
          </button>
          <button className="btn-secondary text-lg px-8 py-4 flex items-center gap-2">
            <Play className="w-5 h-5" />
            See How It Works
          </button>
        </div>
        
        {/* Hero Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <div className="text-2xl sm:text-3xl font-space font-bold gradient-text">2.5K+</div>
            <div className="text-sm text-gray-500">Active Users</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-space font-bold gradient-text">50K+</div>
            <div className="text-sm text-gray-500">Ads Analyzed</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-space font-bold gradient-text">12K+</div>
            <div className="text-sm text-gray-500">Ideas Generated</div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
        <ChevronDown className="w-6 h-6 text-gray-500" />
      </div>
    </section>
  )
}

// Spline wrapper component
function SplineWrapper({ scene }: { scene: string }) {
  const [SplineComponent, setSplineComponent] = useState<React.ComponentType<{ scene: string; className?: string }> | null>(null)

  useEffect(() => {
    import('@splinetool/react-spline').then((mod) => {
      setSplineComponent(() => mod.default)
    })
  }, [])

  if (!SplineComponent) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-navy-900">
        <div className="loader"></div>
      </div>
    )
  }

  return <SplineComponent scene={scene} className="w-full h-full" />
}
