'use client'

import { useState, useEffect } from 'react'
import { 
  Zap, Sparkles, TrendingUp, Users, Crown, Rocket, 
  CheckCircle, Table, MessageSquare, PenTool, FileText, 
  Shield, Play, ChevronDown, X 
} from 'lucide-react'

// Section 2: Video Section
export function VideoSection() {
  return (
    <section id="video-section" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-space font-bold mb-4">See Royalsflow in Action</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Watch how AI transforms chaotic ad research into actionable insights in under 90 seconds.
          </p>
        </div>
        
        {/* VIDEO PLACEHOLDER */}
        <div className="video-placeholder">
          <div className="text-center relative z-10">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Play className="w-10 h-10 text-blue-500" />
            </div>
            <p className="text-gray-400 font-medium max-w-md">
              [VIDEO PLACEHOLDER: A 60-90 second fast-paced motion graphic showing: Screen transitions from chaotic spreadsheet thinking to clean Royalsflow interface → Quick scan of YouTube ad thumbnails → AI processing animation → Results dashboard appearing → Logo and tagline]
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Section 3: Social Proof
export function SocialProof() {
  return (
    <section className="py-12 bg-navy-800/50">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-gray-500 mb-8 font-medium">
          Trusted by 2,500+ Growth Teams at Forward-Thinking Brands
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16">
          <div className="logo-bar text-2xl font-space font-bold text-white">ACME Corp</div>
          <div className="logo-bar text-2xl font-space font-bold text-white">TechStart</div>
          <div className="logo-bar text-2xl font-space font-bold text-white">GrowthLab</div>
          <div className="logo-bar text-2xl font-space font-bold text-white">Brandify</div>
          <div className="logo-bar text-2xl font-space font-bold text-white">AdScale</div>
        </div>
      </div>
    </section>
  )
}

// Section 4: Problem/Solution
export function ProblemSolution() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* The Old Way */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full">
              <X className="w-4 h-4 text-red-500" />
              <span className="text-red-400 text-sm font-medium">The Old Way</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-space font-bold mb-4 text-white">
              Guesswork on Repeat
            </h3>
            <p className="text-gray-400 leading-relaxed">
              You spend hours manually watching competitor ads, taking notes in scattered spreadsheets, and hoping inspiration strikes. By the time you have insights, your competitors have already launched three new campaigns.
            </p>
          </div>
          
          {/* The New Way */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-green-400 text-sm font-medium">The New Way</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-space font-bold mb-4 gradient-text">
              AI-Powered Intelligence
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Royalsflow scans, analyzes, and structures every piece of competitive intelligence—so you get actionable brand ideas in minutes, not weeks.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Section 5: Core Features
export function Features() {
  const features = [
    {
      icon: Zap,
      color: 'blue',
      badge: 'Primary Benefit',
      badgeColor: 'blue',
      title: 'Instant Competitive Intelligence',
      description: "Upload a competitor's YouTube channel or paste ad URLs. Our AI scans every frame, transcript, and CTA—then delivers a structured breakdown of what's working, who's watching, and why it converts.",
      videoDesc: '[UI VIDEO: Cursor hovers over "Analyze" button → Click triggers scanning animation → Progress ring fills 0-100% → Dashboard populates]',
    },
    {
      icon: Sparkles,
      color: 'gold',
      badge: 'Secondary Benefit',
      badgeColor: 'gold',
      title: 'AI-Generated Brand Ideas on Demand',
      description: "Don't just analyze—create. Our AI generates original hook ideas, script outlines, and visual concepts based on what's already winning in your niche. Export to your team or send directly to your creative agency.",
      videoDesc: '[UI VIDEO: User clicks "Generate Ideas" → AI typing animation plays → Cards flip in showing Hooks, Scripts, Visual Concepts]',
    },
    {
      icon: TrendingUp,
      color: 'purple',
      badge: 'Tertiary Benefit',
      badgeColor: 'purple',
      title: 'Track Trends Before They Peak',
      description: "Set up alerts for new ads from competitors. Our system monitors 50,000+ channels and notifies you the moment a brand launches a new campaign—so you can respond faster than ever.",
      videoDesc: '[UI VIDEO: Split screen - YouTube upload vs notification bell → Bell rings and glows gold → Notification slides in]',
    },
  ]

  const colorClasses = {
    blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
    gold: { bg: 'bg-gold-500/10', border: 'border-gold-500/30', text: 'text-gold-400' },
    purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400' },
  }

  return (
    <section id="features" className="py-24 bg-navy-800/30">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-space font-bold text-center mb-16">
          Everything You Need to <span className="gradient-text">Outsmart</span> the Competition
        </h2>
        
        <div className="space-y-20">
          {features.map((feature, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className={`inline-flex items-center gap-2 mb-3 px-3 py-1 ${colorClasses[feature.color as keyof typeof colorClasses].bg} border ${colorClasses[feature.color as keyof typeof colorClasses].border} rounded-full`}>
                  <feature.icon className={`w-4 h-4 ${colorClasses[feature.color as keyof typeof colorClasses].text}`} />
                  <span className={`text-sm font-medium ${colorClasses[feature.color as keyof typeof colorClasses].text}`}>{feature.badge}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-space font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">{feature.description}</p>
                <ul className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span>Benefit point {i}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="micro-video">
                  <div className="text-center p-4">
                    <feature.icon className={`w-12 h-12 ${colorClasses[feature.color as keyof typeof colorClasses].text} mx-auto mb-2`} />
                    <p className="text-xs text-gray-500">{feature.videoDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 6: Use Cases
export function UseCases() {
  const useCases = [
    { icon: Users, title: 'Marketing Agencies', desc: 'Scale your creative output. Generate dozens of ad concepts for client pitches in the time it used to take to research one.' },
    { icon: Crown, title: 'Brand Managers', desc: 'Stay ahead of the market. Monitor competitors and get AI-generated ideas before your next quarterly campaign.' },
    { icon: Rocket, title: 'Growth Teams', desc: 'Move fast. Get real-time insights and fresh angles for A/B testing without manual research slowing you down.' },
  ]

  return (
    <section id="use-cases" className="py-24">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-space font-bold text-center mb-4">
          Built Specifically For <span className="gradient-text">Growth Teams</span>
        </h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
          Whether you're an agency, in-house team, or startup—we help you move faster.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-navy-800/50 rounded-2xl p-8 border border-white/5 hover:border-blue-500/30 transition-all">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                <useCase.icon className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-space font-bold mb-3">{useCase.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{useCase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 7: Integrations
export function Integrations() {
  const integrations = [
    { icon: Table, name: 'Google Sheets', color: 'text-green-500' },
    { icon: MessageSquare, name: 'Slack', color: 'text-purple-500' },
    { icon: PenTool, name: 'Figma', color: 'text-gold-500' },
    { icon: FileText, name: 'Notion', color: 'text-blue-500' },
  ]

  return (
    <section className="py-24 bg-navy-800/30">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-space font-bold mb-4">
          Plays Nice With <span className="gradient-text">Your Stack</span>
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Royalsflow integrates directly with the tools you already use—no setup required, just connect and analyze.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          {integrations.map((item, index) => (
            <div key={index} className="bg-navy-700/50 px-6 py-4 rounded-xl border border-white/10 flex items-center gap-3 hover:border-blue-500/30 transition-all">
              <item.icon className={`w-6 h-6 ${item.color}`} />
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 8: FAQ
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  
  const faqs = [
    {
      q: 'How long does it take to get results?',
      a: 'Most analyses complete in under 2 minutes. Paste a URL or channel link, and you\'ll have full insights before your coffee gets cold.'
    },
    {
      q: 'Is my data secure?',
      a: 'Absolutely. We use enterprise-grade encryption and never share your data. Your competitive research stays 100% private.'
    },
    {
      q: 'Do I need technical skills?',
      a: 'Zero. If you can browse YouTube, you can use Royalsflow. No coding, no setup—just paste and analyze.'
    },
    {
      q: "What's the pricing?",
      a: 'We offer a free tier to get started. Paid plans start at $49/month with no commitments. Cancel anytime.'
    },
  ]

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-space font-bold text-center mb-12">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
        
        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div 
                className="faq-question" 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              </div>
              <div className={`faq-answer text-gray-400 overflow-hidden transition-all ${openIndex === index ? 'max-h-40 pb-4' : 'max-h-0'}`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 9: Final CTA
export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-navy-800/50 to-navy-900">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-bold mb-6">
          Ready to Outsmart Your <span className="gradient-text">Competition?</span>
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
          Join 2,500+ growth teams who are already using AI to stay ahead. Start your free analysis today.
        </p>
        
        <button className="btn-primary text-xl px-10 py-5 gold-glow">
          Start Free Analysis
        </button>
        
        <p className="text-gray-500 text-sm mt-6 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4" />
          No credit card required. Free tier includes 5 analyses per month.
        </p>
      </div>
    </section>
  )
}

// Footer
export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-space text-xl font-bold gradient-text">ROYALSFLOW</span>
          </div>
          
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          
          <div className="text-gray-500 text-sm">
            © 2026 Royalsflow. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

// ROI Calculator
export function ROICalculator() {
  const [budget, setBudget] = useState(10000)
  const hoursSaved = Math.round(budget / 1000 * 2)
  const ideasGenerated = Math.round(budget / 5000)

  return (
    <section className="py-24 bg-navy-800/50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-space font-bold text-center mb-4">
          Calculate Your <span className="gradient-text">ROI</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">See how much time and value Royalsflow can generate for your team.</p>
        
        <div className="bg-navy-700/50 rounded-2xl p-8 border border-white/10">
          <div className="mb-8">
            <label className="block text-gray-400 mb-2 font-medium">Monthly Ad Budget</label>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-2xl font-space font-bold text-white">$1,000</span>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                value={budget} 
                onChange={(e) => setBudget(Number(e.target.value))}
                className="roi-slider flex-1" 
              />
              <span className="text-2xl font-space font-bold text-white">$100,000</span>
            </div>
            <div className="text-center">
              <span className="text-3xl font-space font-bold gradient-text">${budget.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-navy-900/50 rounded-xl p-6 text-center">
              <div className="text-gray-400 mb-2">Hours Saved Per Month</div>
              <div className="text-4xl font-space font-bold text-blue-500">{hoursSaved}</div>
              <div className="text-sm text-gray-500 mt-2">Based on 2hrs saved per analysis</div>
            </div>
            <div className="bg-navy-900/50 rounded-xl p-6 text-center">
              <div className="text-gray-400 mb-2">Ideas Generated</div>
              <div className="text-4xl font-space font-bold text-gold-500">{ideasGenerated}</div>
              <div className="text-sm text-gray-500 mt-2">Actionable concepts per month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
