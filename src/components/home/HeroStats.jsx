import { FaFolderOpen, FaGlobe, FaTrophy } from 'react-icons/fa';
import { homeData } from '../../data/home';
import Container from '../ui/Container';

const STAT_ICONS = {
  folder: FaFolderOpen,
  trophy: FaTrophy,
  globe: FaGlobe,
};

export default function HeroStats() {
  const { bottomBar } = homeData.stats;

  return (
    <section className="relative z-20 -mt-15 pb-8">
      <Container>
        <div className="mx-auto grid max-w-4xl grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-white shadow-lg sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {bottomBar.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || FaGlobe;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-center gap-3.5 px-6 py-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-[length:var(--text-section)] font-bold leading-tight text-navy">
                    {stat.value}
                  </div>
                  <div className="text-[length:var(--text-small)] text-muted">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
