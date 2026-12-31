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
        <div className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-white p-4 shadow-sm md:p-6">
          {bottomBar.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || FaGlobe;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-2 px-2 text-center md:flex-row md:gap-4 md:text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary md:h-12 md:w-12">
                  <Icon className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-bold leading-tight text-navy md:text-[length:var(--text-section)]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted md:text-[length:var(--text-small)]">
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
