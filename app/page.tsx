import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Chrome, Search, ImageIcon, Copy, Zap, Filter, Eye, ScalingIcon as Resize, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-pYuIb5YGThDYuwGt1HAuF8qDoVtCvq.png"
              alt="GhostLib Logo"
              className="w-10 h-10"
            />
            <span className="text-2xl font-bold text-white">GhostLib</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/support" className="text-white/90 hover:text-white transition-colors">
              Support
            </Link>
            <Link href="/privacy-policy" className="text-white/90 hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-yellow-300">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl">
                  🏆
                </span>
              ))}
            </div>
          </div>
        </div>

        <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30">
          Top Productivity Tool for ChatGPT
        </Badge>

        <div className="flex items-center justify-center gap-4 mb-8">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-pYuIb5YGThDYuwGt1HAuF8qDoVtCvq.png"
            alt="GhostLib Logo"
            className="w-20 h-20"
          />
          <div>
            <h1 className="text-6xl font-bold text-white mb-2">
              Meet, <span className="text-yellow-300">GhostLib</span>
            </h1>
          </div>
        </div>

        <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Supercharge Your ChatGPT Experience. Navigate prompts instantly, search with precision, and access images
          seamlessly — all from a sleek side-drawer that transforms your workflow.
        </p>

        {/* Download Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 font-semibold px-8 py-4 text-lg">
            <Chrome className="w-6 h-6 mr-3" />
            Download for Chrome
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg bg-transparent"
          >
            <Download className="w-6 h-6 mr-3" />
            Download for Edge
          </Button>
        </div>

        {/* Add to Chrome/Edge Badge */}
        <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-2">
              <Chrome className="w-8 h-8 text-blue-500" />
            </div>
            <div className="text-left">
              <div className="text-white font-semibold">ADD TO</div>
              <div className="text-white/80">CHROME/EDGE</div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <h2 className="text-3xl font-bold text-white text-center mb-8">See GhostLib in Action</h2>
            <div className="aspect-video rounded-2xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/bCQUSVFU8AM"
                title="GhostLib Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Everything you need to supercharge your ChatGPT workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: "One-Click Prompt Navigation",
              description: "Instantly jump to any prompt in your chat history without scrolling.",
            },
            {
              icon: <Clock className="w-8 h-8" />,
              title: "Real-Time Prompt Updates",
              description: "New prompts appear automatically in your GhostLib drawer — never lose track.",
            },
            {
              icon: <Search className="w-8 h-8" />,
              title: "Advanced Search & Filters",
              description: "Find exactly what you need in seconds using the built-in search bar and active filters.",
            },
            {
              icon: <ImageIcon className="w-8 h-8" />,
              title: "Image Preview & Download",
              description: "View images from prompts instantly and download them without leaving your conversation.",
            },
            {
              icon: <Eye className="w-8 h-8" />,
              title: "Dedicated Media Tab",
              description: "Access every image from your entire chat in one organized place.",
            },
            {
              icon: <Copy className="w-8 h-8" />,
              title: "Copy Prompts Instantly",
              description: "Copy text from any prompt directly from GhostLib without scrolling in ChatGPT.",
            },
            {
              icon: <Filter className="w-8 h-8" />,
              title: "Seamless ChatGPT Integration",
              description: "Matches ChatGPT's light and dark modes perfectly for a native feel.",
            },
            {
              icon: <Resize className="w-8 h-8" />,
              title: "Responsive & Resizable UI",
              description: "Fits perfectly alongside ChatGPT and adjusts to any window size.",
            },
            {
              icon: <Zap className="w-8 h-8" />,
              title: "Boost Productivity",
              description: "Save time, avoid frustration, and focus on what matters — creating and iterating on ideas.",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-colors"
            >
              <CardContent className="p-6">
                <div className="text-yellow-300 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20 text-center">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-pYuIb5YGThDYuwGt1HAuF8qDoVtCvq.png"
            alt="GhostLib Logo"
            className="w-16 h-16 mx-auto mb-6"
          />
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your ChatGPT Experience?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already supercharged their productivity with GhostLib.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-semibold px-8 py-4 text-lg"
            >
              <Chrome className="w-6 h-6 mr-3" />
              Get GhostLib for Chrome
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg bg-transparent"
            >
              <Download className="w-6 h-6 mr-3" />
              Get GhostLib for Edge
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-white/20">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-pYuIb5YGThDYuwGt1HAuF8qDoVtCvq.png"
              alt="GhostLib Logo"
              className="w-8 h-8"
            />
            <span className="text-white font-semibold">GhostLib</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/support" className="text-white/70 hover:text-white transition-colors">
              Support
            </Link>
            <Link href="/privacy-policy" className="text-white/70 hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
        <div className="text-center mt-6 pt-6 border-t border-white/10">
          <p className="text-white/60">© 2024 GhostLib. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
