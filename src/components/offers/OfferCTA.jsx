import { Link } from 'react-router-dom';
import Container from '../ui/Container';

export default function OfferCTA() {
  return (
    <section className="bg-background py-14">
      <Container>
        <div className="rounded-2xl bg-gradient-to-r from-navy to-primary px-6 py-12 text-center text-white shadow-md sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Publish Your Blog?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Choose a suitable package and submit your content to our blogging
            platform.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/submit-blog"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-light-blue"
            >
              Submit Your Blog
            </Link>
            <Link
              to="/author/login"
              className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Become an Author
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
