'use client';

import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Card } from '@/app/components/ui/Card';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow section">
        <div className="container-main max-w-3xl">
          <h1 className="text-5xl font-bold mb-8">Terms & Conditions</h1>

          <Card className="prose prose-invert max-w-none">
            <div className="space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">2. Use License</h2>
                <p>
                  Permission is granted to temporarily download one copy of the materials (information or software) on CYBER FORCE website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to decompile or reverse engineer any software</li>
                  <li>Remove any copyright or other proprietary notations</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">3. Disclaimer</h2>
                <p>
                  The materials on CYBER FORCE website are provided on an 'as is' basis. CYBER FORCE makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">4. Limitations</h2>
                <p>
                  In no event shall CYBER FORCE or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on CYBER FORCE website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">5. Accuracy of Materials</h2>
                <p>
                  The materials appearing on CYBER FORCE website could include technical, typographical, or photographic errors. CYBER FORCE does not warrant that any of the materials on its website are accurate, complete, or current. CYBER FORCE may make changes to the materials contained on its website at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">6. Links</h2>
                <p>
                  CYBER FORCE has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by CYBER FORCE of the site. Use of any such linked website is at the user's own risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">7. Modifications</h2>
                <p>
                  CYBER FORCE may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">8. Governing Law</h2>
                <p>
                  These terms and conditions are governed by and construed in accordance with the laws of Nigeria, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">9. User Responsibilities</h2>
                <p>
                  Users agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of account credentials</li>
                  <li>Not engage in illegal or harmful activities</li>
                  <li>Respect intellectual property rights</li>
                  <li>Not transmit viruses or malicious code</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">10. Service Cancellation</h2>
                <p>
                  CYBER FORCE reserves the right to cancel or suspend services at any time for violation of these terms or for any other reason at its discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">11. Payment Terms</h2>
                <p>
                  Services are provided on a per-request basis. Payment terms, refund policies, and pricing are subject to change with notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">12. Contact Information</h2>
                <p>
                  For inquiries regarding these terms, please contact:
                </p>
                <p className="mt-3">
                  Email: ask4cyberforce@gmail.com<br />
                  Phone: 09165262509<br />
                  Location: Numan, Adamawa State, Nigeria
                </p>
              </section>

              <section className="border-t border-white/10 pt-6 mt-6">
                <p className="text-sm text-gray-400">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
