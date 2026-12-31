import bannerImg from '../../assets/banner.jpeg';
import { submitBlogData } from '../../data/submitBlog';
import Container from '../ui/Container';

export default function SubmitBanner() {
  const { banner } = submitBlogData;

  return (
    <section className="relative overflow-hidden py-8 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 origin-top-left scale-[1.06] bg-cover bg-left-top"
        style={{ backgroundImage: `url(${bannerImg})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.98] via-white/90 to-white/60 md:from-white/95 md:via-white/85 md:to-white/30"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[length:var(--text-small)] font-semibold tracking-wider text-primary">
              {banner.eyebrow}
            </span>
            <span className="h-0.5 w-16 bg-primary/40" aria-hidden="true" />
          </div>

          <h1 className="text-[length:var(--text-page-mobile)] font-bold leading-tight text-navy sm:text-[length:var(--text-hero)]">
            {banner.headingPrefix}
            <span className="text-primary">{banner.headingHighlight}</span>
          </h1>

          <p className="text-[length:var(--text-body)] text-muted">
            {banner.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
