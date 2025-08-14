import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Mail, MessageCircle, Book, Bug } from "lucide-react"

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-pYuIb5YGThDYuwGt1HAuF8qDoVtCvq.png"
              alt="GhostLib Logo"
              className="w-10 h-10"
            />
            <span className="text-2xl font-bold text-white">GhostLib</span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Support Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">Support Center</h1>
            <p className="text-xl text-white/80">Get help with GhostLib and make the most of your ChatGPT experience</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <Book className="w-6 h-6 text-yellow-300" />
                  Getting Started
                </CardTitle>
              </CardHeader>
              <CardContent className="text-white/80">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-white mb-2">Installation</h3>
                    <p>1. Download GhostLib from the Chrome Web Store or Edge Add-ons</p>
                    <p>2. Click "Add to Chrome/Edge" and confirm the installation</p>
                    <p>3. Navigate to ChatGPT and look for the GhostLib drawer on the right side</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">First Use</h3>
                    <p>
                      Once installed, GhostLib will automatically start tracking your prompts and images in any ChatGPT
                      conversation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <MessageCircle className="w-6 h-6 text-yellow-300" />
                  Common Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="text-white/80">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-white mb-2">Does GhostLib work with ChatGPT Plus?</h3>
                    <p>Yes! GhostLib works with both free and Plus versions of ChatGPT.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Can I resize the GhostLib drawer?</h3>
                    <p>The drawer is fully resizable and responsive to fit your workflow.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Is my data secure?</h3>
                    <p>
                      Yes, GhostLib processes everything locally in your browser. No data is sent to external servers.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <Mail className="w-6 h-6 text-yellow-300" />
                  Contact Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 mb-4">Need personalized help? Our support team is here to assist you.</p>
                <Button className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-semibold">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <Bug className="w-6 h-6 text-yellow-300" />
                  Report a Bug
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 mb-4">Found an issue? Help us improve GhostLib by reporting bugs.</p>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold bg-transparent"
                >
                  <Bug className="w-4 h-4 mr-2" />
                  Report Bug
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Feature Guide */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Feature Guide</h2>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Navigation Features</h3>
                  <ul className="space-y-2 text-white/80">
                    <li>• Click any prompt to jump directly to it in your chat</li>
                    <li>• Use the search bar to find specific prompts quickly</li>
                    <li>• Filter prompts by type or content</li>
                    <li>• Real-time updates as you create new prompts</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Media Features</h3>
                  <ul className="space-y-2 text-white/80">
                    <li>• View all images from your chat in the Media tab</li>
                    <li>• Click thumbnails for instant image preview</li>
                    <li>• Download images directly from GhostLib</li>
                    <li>• Organized view of all visual content</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
