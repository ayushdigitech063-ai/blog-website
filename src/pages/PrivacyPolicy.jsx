import { useEffect } from 'react';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Legal
          </p>
          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last updated: January 2026
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-navy/90">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us when you submit a blog,
                apply to become an author, subscribe to our newsletter, or contact our team.
                This may include your name, email address, phone number, social profile
                links, and submitted content.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to review and publish submitted articles,
                manage author accounts, respond to inquiries, send newsletter updates you
                have opted into, and improve our publishing platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">3. Cookies &amp; Analytics</h2>
              <p>
                We may use essential cookies and standard analytics tools to understand
                site traffic, maintain session security, and improve user experience. You
                can control cookie preferences through your browser settings.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">4. Data Sharing &amp; Security</h2>
              <p>
                We do not sell your personal information to third parties. We implement
                appropriate technical and organizational measures to protect your data
                against unauthorized access, alteration, or disclosure.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or wish to request
                updates or deletion of your personal data, please contact our editorial
                team through the contact details listed on our website.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
