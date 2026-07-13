'use client';

import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Card } from '@/app/components/ui/Card';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow section">
        <div className="container-main max-w-3xl">
          <h1 className="text-5xl font-bold mb-8">Privacy Policy</h1>

          <Card className="prose prose-invert max-w-none">
            <div className="space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-3">1. Introduction</h2>
                <p>
                  CYBER FORCE ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">2. Information We Collect</h2>
                <p>We collect information in the following ways:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Information you provide directly (name, email, phone, address)</li>
                  <li>Information automatically collected (IP address, browser type, cookies)</li>
                  <li>Information from third parties (payment processors, analytics services)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide and improve our services</li>
                  <li>Process your requests and transactions</li>
                  <li>Send promotional emails and updates</li>
                  <li>Comply with legal obligations</li>
                  <li>Prevent fraud and ensure security</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">4. Data Security</h2>
                <p>
                  We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">5. Cookies and Tracking</h2>
                <p>
                  Our website uses cookies to enhance your user experience. You can control cookie settings in your browser preferences. By using our site, you consent to our use of cookies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">6. Third-Party Services</h2>
                <p>
                  We may use third-party services (analytics, payment processors) that have their own privacy policies. We are not responsible for their practices.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">8. Data Retention</h2>
                <p>
                  We retain your personal information for as long as necessary to provide our services and comply with legal obligations.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">9. Children's Privacy</h2>
                <p>
                  Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">10. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-3">11. Contact Us</h2>
                <p>If you have questions about this Privacy Policy, please contact us:</p>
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
