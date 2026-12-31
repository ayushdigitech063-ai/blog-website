import { useEffect } from 'react';

export default function TermsAndConditions() {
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
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last updated: January 2026
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-navy/90">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">1. Acceptance of Terms</h2>
              <p>
                By accessing or using this website, you agree to be bound by these Terms
                &amp; Conditions and our Content Guidelines. If you do not agree with any
                part of these terms, please do not use our platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">2. Content Submissions &amp; Originality</h2>
              <p>
                All articles, images, and materials submitted for publication must be
                original, accurate, and free of plagiarism or copyright infringement. By
                submitting content, you grant us a non-exclusive license to publish,
                edit, format, and display the content on our platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">3. Editorial Review</h2>
              <p>
                Our editorial and SEO team reserves the right to review, edit for clarity
                or formatting, approve, or reject any submission at our sole discretion.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">4. Prohibited Conduct</h2>
              <p>
                You agree not to submit unlawful, defamatory, misleading, spam, or
                malicious content, or attempt to interfere with the normal operation and
                security of the website.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">5. Changes to Terms</h2>
              <p>
                We may update these Terms &amp; Conditions from time to time. Continued
                use of the website after changes are posted constitutes acceptance of the
                updated terms.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
