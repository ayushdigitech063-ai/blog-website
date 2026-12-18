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
    <section className="bg-background pb-10 pt-6">
      <Container>
        <div className="grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-white p-6 shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
          {bottomBar.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || FaGlobe;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-center gap-4 py-3 md:py-0"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[length:var(--text-section)] font-bold leading-tight text-navy">
                    {stat.value}
                  </p>
                  <p className="text-[length:var(--text-small)] text-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
