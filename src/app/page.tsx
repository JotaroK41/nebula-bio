import Link from 'next/link'
import { Button } from '@/components/ui'
import { ArrowRight, Sparkles, Layout, Zap, Share2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white">
      {/* Hero Section */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <span className="font-bold text-xl">E</span>
          </div>
          <span className="font-bold text-2xl tracking-tight">e-z.bio</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/auth/login" className="text-white/60 hover:text-white transition-colors font-medium">Login</Link>
          <Link href="/auth/signup">
            <Button className="px-5 py-2">Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-24 sm:py-32">
        <div className="relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10" />

          <div className="text-center max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm text-indigo-400 font-medium">
              <Sparkles size={16} />
              The most beautiful link-in-bio
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1]">
              One link to rule them <span className="text-indigo-500">all.</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/50 leading-relaxed">
              Create a stunning, personalized landing page for your brand in minutes.
              Share everything you are in one e-z link.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/auth/signup">
                <Button className="w-full sm:w-auto px-8 py-4 text-lg">
                  Claim your link
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto px-8 py-4 text-lg">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-40">
          {[
            { icon: Layout, title: 'Beautiful Design', desc: 'Inspired by modern aesthetics with glassmorphism and smooth animations.' },
            { icon: Zap, title: 'Lightning Fast', desc: 'Built with Next.js for instant loading and SEO optimization.' },
            { icon: Share2, title: 'Easy Sharing', desc: 'One unique URL for all your social platforms and links.' }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-white/5 py-12 mt-40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-white/40 text-sm">
          <p>© 2026 e-z.bio. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
