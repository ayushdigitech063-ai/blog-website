import { useEffect } from 'react';

export default function Disclaimer() {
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
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last updated: January 2026
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-navy/90">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">1. General Information</h2>
              <p>
                The content published on this website is provided for general
                informational and educational purposes only. While we strive to keep
                information accurate and up to date, we make no warranties of any kind
                regarding completeness, accuracy, reliability, or suitability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">2. Author Views</h2>
              <p>
                Views and opinions expressed in guest posts and author articles belong
                solely to the respective authors and do not necessarily reflect the
                official policy or position of the platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">3. External Links</h2>
              <p>
                Our articles may contain links to external websites that are not
                provided or maintained by us. We do not guarantee the accuracy,
                relevance, timeliness, or completeness of any information on external
                websites.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy">4. Professional Advice</h2>
              <p>
                Nothing on this website constitutes professional legal, financial,
                medical, or technical advice. Always seek the advice of a qualified
                professional regarding any specific question or situation.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
