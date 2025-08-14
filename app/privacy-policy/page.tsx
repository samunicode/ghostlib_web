import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPolicyPage() {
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

      {/* Privacy Policy Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <h1 className="text-4xl font-bold text-white mb-8 text-center">Privacy Policy</h1>

            <div className="prose prose-invert max-w-none">
              <div className="text-white/80 space-y-6">
                <p className="text-lg">
                  <strong className="text-white">Last updated:</strong> December 2024
                </p>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Our Commitment to Privacy</h2>
                  <p>
                    At GhostLib, we take your privacy seriously. This Privacy Policy explains how we collect, use, and
                    protect your information when you use our Chrome extension.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Information We Collect</h2>
                  <h3 className="text-xl font-semibold text-white mb-2">Local Data Processing</h3>
                  <p>
                    GhostLib operates entirely within your browser. We process your ChatGPT conversations locally to
                    provide features like prompt navigation, search, and image organization. This data never leaves your
                    device.
                  </p>

                  <h3 className="text-xl font-semibold text-white mb-2">No Personal Data Collection</h3>
                  <p>
                    We do not collect, store, or transmit any personal information, chat content, or usage data to
                    external servers. Your conversations and prompts remain completely private.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">How We Use Information</h2>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Organize and display your ChatGPT prompts for easy navigation</li>
                    <li>Enable search and filtering functionality within your conversations</li>
                    <li>Provide image preview and download capabilities</li>
                    <li>Maintain the extension's functionality and user interface</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Data Storage</h2>
                  <p>
                    All data processed by GhostLib is stored locally in your browser using Chrome's storage APIs. This
                    includes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 mt-2">
                    <li>Extension preferences and settings</li>
                    <li>Cached prompt data for faster navigation</li>
                    <li>UI state and customization options</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Third-Party Services</h2>
                  <p>
                    GhostLib integrates with ChatGPT by OpenAI but does not share any data with OpenAI beyond what you
                    directly input into ChatGPT. We do not use analytics services, tracking pixels, or other third-party
                    data collection tools.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Permissions</h2>
                  <p>GhostLib requests the following browser permissions:</p>
                  <ul className="list-disc list-inside space-y-2 mt-2">
                    <li>
                      <strong>Active Tab:</strong> To interact with ChatGPT pages
                    </li>
                    <li>
                      <strong>Storage:</strong> To save your preferences locally
                    </li>
                    <li>
                      <strong>Host Permissions:</strong> To function on ChatGPT domains
                    </li>
                  </ul>
                  <p className="mt-2">
                    These permissions are used solely to provide GhostLib's functionality and are not used for data
                    collection or tracking.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Data Security</h2>
                  <p>
                    Since all data processing occurs locally in your browser, your information is protected by your
                    browser's security measures. We recommend keeping your browser updated for optimal security.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Updates to This Policy</h2>
                  <p>
                    We may update this Privacy Policy from time to time. Any changes will be posted on this page with an
                    updated "Last updated" date. We encourage you to review this policy periodically.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-white mb-4">Contact Us</h2>
                  <p>
                    If you have any questions about this Privacy Policy or GhostLib's privacy practices, please contact
                    us through our support channels.
                  </p>
                </section>

                <div className="bg-white/5 rounded-2xl p-6 mt-8">
                  <h3 className="text-xl font-semibold text-white mb-2">Summary</h3>
                  <p>
                    GhostLib is designed with privacy in mind. We don't collect your data, we don't track you, and
                    everything happens locally in your browser. Your ChatGPT conversations and usage patterns remain
                    completely private.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
